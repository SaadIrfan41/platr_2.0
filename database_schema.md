# Database Schema

```mermaid
erDiagram

    USERS {
        text id PK
        text name
        text email
        boolean email_verified
        text image
        timestamp created_at
        timestamp updated_at
    }

    SESSIONS {
        text id PK
        timestamp expires_at
        text token
        timestamp created_at
        timestamp updated_at
        text ip_address
        text user_agent
        text user_id FK
    }

    ACCOUNTS {
        text id PK
        text account_id
        text provider_id
        text user_id FK
        text access_token
        text refresh_token
        text id_token
        timestamp access_token_expires_at
        timestamp refresh_token_expires_at
        text scope
        text password
        timestamp created_at
        timestamp updated_at
    }

    VERIFICATIONS {
        text id PK
        text identifier
        text value
        timestamp expires_at
        timestamp created_at
        timestamp updated_at
    }

    TENANTS {
        text id PK
        text name
        text slug
        text custom_domain
        text plan
        text status
    }

    USER_TENANTS {
        text id PK
        text user_id FK
        text tenant_id FK
        text role
        text status
    }

    BRANCHES {
        text id PK
        text tenant_id FK
        text name
        text address
        numeric lat
        numeric lng
        text phone
        text status
    }

    CATEGORIES {
        text id PK
        text tenant_id FK
        text name
        boolean is_active
        int sort_order
    }

    PRODUCTS {
        text id PK
        text tenant_id FK
        text category_id FK
        text name
        text description
        numeric base_price
        text image_url
        boolean is_active
    }

    PRODUCT_VARIANTS {
        text id PK
        text product_id FK
        text name
        numeric price
    }

    PRODUCT_MODIFIERS {
        text id PK
        text product_id FK
        text name
        numeric price
    }

    ORDERS {
        text id PK
        text tenant_id FK
        text branch_id FK
        text customer_id FK "Nullable"
        text customer_name_snapshot
        text customer_phone_snapshot
        text status
        text order_type
        text table_number
        numeric subtotal
        numeric discount_amount
        text coupon_code
        numeric tax
        numeric delivery_fee
        numeric total
        text delivery_address
        numeric lat
        numeric lng
        text notes
        timestamp created_at
        timestamp updated_at
    }

    ORDER_ITEMS {
        text id PK
        text order_id FK
        text product_id FK
        text variant_id FK
        text name_snapshot
        text variant_name_snapshot
        numeric price_snapshot
        int quantity
        numeric total_price
    }

    ORDER_ITEM_MODIFIERS {
        text id PK
        text order_item_id FK
        text name
        numeric price
    }

    PAYMENTS {
        text id PK
        text order_id FK
        text method
        text status
        numeric amount
        boolean cod_collected
        timestamp created_at
    }

    DELIVERIES {
        text id PK
        text tenant_id FK
        text order_id FK
        text branch_id FK
        text driver_id FK
        text status
        timestamp assigned_at
        timestamp picked_up_at
        timestamp delivered_at
        text failure_reason
    }

    RIDERS {
        text id PK
        text tenant_id FK
        text user_id FK
        text status
        text vehicle_type
    }

    %% RELATIONSHIPS

    USERS ||--o{ SESSIONS : has
    USERS ||--o{ ACCOUNTS : has

    USERS ||--o{ USER_TENANTS : has
    TENANTS ||--o{ USER_TENANTS : has

    TENANTS ||--o{ BRANCHES : owns
    TENANTS ||--o{ CATEGORIES : owns
    TENANTS ||--o{ PRODUCTS : owns
    TENANTS ||--o{ ORDERS : owns
    TENANTS ||--o{ DELIVERIES : owns

    CATEGORIES ||--o{ PRODUCTS : contains

    PRODUCTS ||--o{ PRODUCT_VARIANTS : has
    PRODUCTS ||--o{ PRODUCT_MODIFIERS : has

    USERS ||--o{ ORDERS : places

    ORDERS ||--o{ ORDER_ITEMS : contains
    PRODUCTS ||--o{ ORDER_ITEMS : "product ordered"
    PRODUCT_VARIANTS ||--o{ ORDER_ITEMS : "variant ordered"
    
    ORDER_ITEMS ||--o{ ORDER_ITEM_MODIFIERS : has

    ORDERS ||--|| PAYMENTS : has
    ORDERS ||--|| DELIVERIES : has

    USERS ||--o{ RIDERS : can_be
    RIDERS ||--o{ DELIVERIES : handles

    BRANCHES ||--o{ ORDERS : processes
    BRANCHES ||--o{ DELIVERIES : serves
```
