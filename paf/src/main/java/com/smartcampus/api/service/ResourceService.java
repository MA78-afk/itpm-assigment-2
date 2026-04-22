package com.smartcampus.api.service;

import com.smartcampus.api.dto.request.ResourceRequest;
import com.smartcampus.api.dto.response.ResourceResponse;
import com.smartcampus.api.enums.ResourceStatus;

import java.util.List;

public interface ResourceService {
    ResourceResponse createResource(ResourceRequest request);
    ResourceResponse updateResource(String id, ResourceRequest request);
    ResourceResponse getResourceById(String id);
    List<ResourceResponse> getAllResources();
    void deleteResource(String id);
    
    // Filtering
    List<ResourceResponse> getResourcesByType(String type);
    List<ResourceResponse> getResourcesByLocation(String location);
    List<ResourceResponse> getResourcesByStatus(ResourceStatus status);
    List<ResourceResponse> getResourcesByMinCapacity(Integer capacity);
}
