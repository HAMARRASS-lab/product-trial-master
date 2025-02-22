package com.back.backend.dto;

//Use a DTO to display specific product information(UI)
public class ProductDto {


    private String code;
    private String name;
    private String image;
    private String category;
    private double price;
    private int quantity;
    private double rating;

    public ProductDto() {
    }

    public ProductDto(String code, String name, String description, String image, String category, double price, String internalReference, int quantity, int shellId, double rating) {
        this.code = code;
        this.name = name;

        this.image = image;
        this.category = category;
        this.price = price;

        this.quantity = quantity;

        this.rating = rating;
    }

    public ProductDto(Long id, String code, String name, String description, String image, String category, double price, int quantity, String internalReference, int shellId, double rating) {

        this.code = code;
        this.name = name;
        this.image = image;
        this.category = category;
        this.price = price;
        this.quantity = quantity;
        this.rating = rating;
    }


    public String getCode() {
        return code;
    }

    public void setCode(String code) {
        this.code = code;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }


    public String getImage() {
        return image;
    }

    public void setImage(String image) {
        this.image = image;
    }

    public String getCategory() {
        return category;
    }

    public void setCategory(String category) {
        this.category = category;
    }

    public int getQuantity() {
        return quantity;
    }

    public void setQuantity(int quantity) {
        this.quantity = quantity;
    }

    public double getPrice() {
        return price;
    }

    public void setPrice(double price) {
        this.price = price;
    }



    public double getRating() {
        return rating;
    }

    public void setRating(double rating) {
        this.rating = rating;
    }
}
