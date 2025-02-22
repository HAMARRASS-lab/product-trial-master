package com.back.backend.service;

import com.back.backend.entities.Product;
import com.back.backend.enums.InventoryStatus;
import com.back.backend.repository.ProductRepository;
import jakarta.persistence.EntityNotFoundException;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.server.ResponseStatusException;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.util.List;
import java.util.Optional;
import java.util.UUID;


@Service
@Transactional
public class ProductService {

    @Autowired
    private ProductRepository productRepository;

    ProductService(ProductRepository productRepository) {
        this.productRepository = productRepository;
    }

    public List<Product> getAllProducts() {
        return productRepository.findAll();
    }

    public void deleteProductById(Long id) {
        productRepository.deleteById(id);
    }

    public Product addProduct(@RequestBody Product product) {
        return productRepository.save(product);
    }


    public Product getProductById(Long id) {
        return productRepository.findById(id)
                .orElseThrow(() -> new EntityNotFoundException("Product not found with id: " + id));
    }

    public Product updateProduct(Long id, Product productDetails) {
        Optional<Product> existingProductOpt = productRepository.findById(id);

        if (existingProductOpt.isPresent()) {
            Product existingProduct = existingProductOpt.get();

            if (productDetails.getCode() != null) existingProduct.setCode(productDetails.getCode());
            if (productDetails.getName() != null) existingProduct.setName(productDetails.getName());
            if (productDetails.getDescription() != null)
                existingProduct.setDescription(productDetails.getDescription());
            if (productDetails.getImage() != null) existingProduct.setImage(productDetails.getImage());
            if (productDetails.getCategory() != null) existingProduct.setCategory(productDetails.getCategory());
            if (productDetails.getPrice() > 0) existingProduct.setPrice(productDetails.getPrice());
            if (productDetails.getQuantity() >= 0) existingProduct.setQuantity(productDetails.getQuantity());
            if (productDetails.getInternalReference() != null)
                existingProduct.setInternalReference(productDetails.getInternalReference());
            if (productDetails.getShellId() > 0) existingProduct.setShellId(productDetails.getShellId());
            if (productDetails.getRating() > 0) existingProduct.setRating(productDetails.getRating());
            if (productDetails.getInventoryStatus() != null)
                existingProduct.setInventoryStatus(productDetails.getInventoryStatus());

            return productRepository.save(existingProduct);
        }
        return null;
    }

    public Product addProductImage(MultipartFile file, Long productId) throws IOException {
        Path folderPath = Paths.get(System.getProperty("user.home"), "enset-data", "products");

        if (!Files.exists(folderPath)) {
            Files.createDirectories(folderPath);
        }

        String fileName = UUID.randomUUID().toString() + ".jpg";
        Path filePath = Paths.get(folderPath.toString(), fileName);
        Files.copy(file.getInputStream(), filePath, StandardCopyOption.REPLACE_EXISTING);

        Product product = productRepository.findById(productId).orElseThrow(() ->
                new ResponseStatusException(HttpStatus.NOT_FOUND, "Product not found"));

        product.setImage(filePath.toString());
        return productRepository.save(product);
    }

    public Product updateProductByInventoryStatus(InventoryStatus inventoryStatus, Long id) {
        Product product = productRepository.findById(id).orElseThrow(EntityNotFoundException::new);
        product.setInventoryStatus(inventoryStatus);
        return productRepository.save(product);
    }
}
