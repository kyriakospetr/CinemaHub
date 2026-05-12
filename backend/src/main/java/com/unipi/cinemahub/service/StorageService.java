package com.unipi.cinemahub.service;

import com.unipi.cinemahub.config.MinioProperties;
import com.unipi.cinemahub.exception.InternalServerException;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;
import software.amazon.awssdk.auth.credentials.AwsBasicCredentials;
import software.amazon.awssdk.auth.credentials.StaticCredentialsProvider;
import software.amazon.awssdk.core.sync.RequestBody;
import software.amazon.awssdk.regions.Region;
import software.amazon.awssdk.services.s3.S3Client;
import software.amazon.awssdk.services.s3.model.HeadObjectRequest;
import software.amazon.awssdk.services.s3.model.NoSuchKeyException;
import software.amazon.awssdk.services.s3.model.PutObjectRequest;

import java.io.IOException;
import java.net.URI;
import java.security.MessageDigest;
import java.security.NoSuchAlgorithmException;
import java.util.Base64;

@Service
public class StorageService {

    private final S3Client s3;
    private final MinioProperties props;

    public StorageService(MinioProperties props) {
        this.props = props;
        this.s3 = S3Client.builder()
                .endpointOverride(URI.create(props.getUrl()))
                .credentialsProvider(StaticCredentialsProvider.create(
                        AwsBasicCredentials.create(props.getAccessKey(), props.getSecretKey())))
                .region(Region.US_EAST_1)
                .forcePathStyle(true)
                .build();
    }

    public String upload(MultipartFile file) {
        try {
            byte[] fileBytes = file.getBytes();
            String contentHash = calculateHash(fileBytes);
            String key = contentHash + getExtension(file.getOriginalFilename());

            // Check if already exists
            if (objectExists(key)) {
                return buildUrl(key);
            }

            // Upload new file
            s3.putObject(
                    PutObjectRequest.builder()
                            .bucket(props.getBucketName())
                            .key(key)
                            .contentType(file.getContentType())
                            .build(),
                    RequestBody.fromBytes(fileBytes)
            );

            return buildUrl(key);

        } catch (IOException e) {
            throw new InternalServerException("Error while uploading file to S3");
        }
    }

    private String calculateHash(byte[] content) {
        try {
            MessageDigest digest = MessageDigest.getInstance("SHA-256");
            byte[] hash = digest.digest(content);
            // Use URL-safe Base64 (no slashes in filenames)
            return Base64.getUrlEncoder().withoutPadding().encodeToString(hash)
                    .substring(0, 32); // Shorten if needed
        } catch (NoSuchAlgorithmException e) {
            throw new InternalServerException("Error hashing file");
        }
    }

    private boolean objectExists(String key) {
        try {
            s3.headObject(HeadObjectRequest.builder()
                    .bucket(props.getBucketName())
                    .key(key)
                    .build());
            return true;
        } catch (NoSuchKeyException e) {
            return false;
        }
    }

    private String buildUrl(String key) {
        return props.getPublicUrl() + "/" + props.getBucketName() + "/" + key;
    }

    private String getExtension(String filename) {
        if (filename == null || !filename.contains(".")) return "";
        return filename.substring(filename.lastIndexOf("."));
    }

    public void delete(String imageUrl) {
        String prefix = props.getPublicUrl() + "/" + props.getBucketName() + "/";
        String key = imageUrl.substring(prefix.length());
        s3.deleteObject(b -> b.bucket(props.getBucketName()).key(key));
    }
}

// mc alias set local http://localhost:9000 minioadmin minioadmin
//  mc mb --ignore-existing local/movies
//  mc anonymous set public local/movies