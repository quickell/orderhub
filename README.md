# OrderHub

React application for managing orders and clients.

## Requirements

- Node.js 14+
- npm or yarn
- Spring Boot backend (port 8081)

## Installation

```sh
npm install
```

## Running

### Quick Start (Windows)

Just run:

```sh
npm run start
```

### Manual Setup

**Terminal 1 - Frontend:**

```sh
npm start
```

App will open at `http://localhost:3050/theGame`

**Terminal 2 - Backend:**

Start Spring Boot on port 8081. If using different port, change it in `src/config/index.js`:

```javascript
ORDERS_SERVICE: 'http://localhost:YOUR_PORT'
```

## Project Structure

### Main Folders

**`src/app/`** - Redux and core logic

- `actions/` - Redux actions (orders, clients, user)
- `reducers/` - Redux reducers
- `components/` - Shared components (Header, LeftNavBar)
- `constants/` - App constants

**`src/pages/`** - Application pages

- **`orders/`** - Orders management
  - `containers/` - OrdersList, OrderDetail
  - `components/` - OrdersTable, OrderForm, OrderHeader, OrdersFilters
  - `hooks/` - useOrdersList, useOrderData
  - `utils/` - formatters for dates and amounts

- **`clients/`** - Clients management
  - `containers/` - ClientsList, ClientDetail
  - `components/` - ClientsTable, ClientDetailForm, ClientDetailHeader, ClientsFilters
  - `hooks/` - useClientsList, useClientData

- **`login/`** - Authentication
- **`default/`** - Home page
- **`secret/`** - Protected page

**`src/components/`** - Reusable components

- Button, Card, TextField, Select, Dialog, Toast, etc.
- All basic UI components

**`src/misc/`** - Utilities

- `hooks/` - custom hooks (useTheme, useToast, useDeleteDialog)
- `utils/` - utilities (validators, sanitize, errorHandler)
- `providers/` - providers (ThemeProvider, IntlProvider)
- `requests/` - axios configuration

**`src/config/`** - Configuration (service URLs)

**`src/constants/`** - Constants (pages, pagesURLs, authorities)

## Pages

- `/theGame/default` - Home
- `/theGame/login` - Login
- `/theGame/orders` - Orders list
- `/theGame/orders/:id` - Order details
- `/theGame/orders/create` - Create order
- `/theGame/clients` - Clients list
- `/theGame/clients/:id` - Client details
- `/theGame/clients/create` - Create client

## API Endpoints

Frontend expects these endpoints:

**Orders:**

- `GET /api/orders` - list (query: page, size, status, clientId, orderDateFrom, orderDateTo, totalAmountFrom, totalAmountTo)
- `GET /api/orders/:id` - details
- `POST /api/orders` - create
- `PUT /api/orders/:id` - update
- `DELETE /api/orders/:id` - delete

**Clients:**

- `GET /api/clients` - list (query: page, size, name)
- `GET /api/clients/:id` - details
- `POST /api/clients` - create
- `PUT /api/clients/:id` - update
- `DELETE /api/clients/:id` - delete

**Users:**

- `GET /api/user/get` - current user
- `POST /api/user/signIn` - sign in
- `POST /api/user/signUp` - sign up

## Features

- Order filtering by status, client, date, amount
- Client filtering by name
- Pagination with URL persistence
- Client-side form validation
- Error handling with user-friendly messages
- Toast notifications
- Dark/light theme support
- Internationalization (Ukrainian/English)

## CORS Configuration

Make sure backend allows requests from `http://localhost:3050`. Add to Spring Boot:

```java
@Configuration
public class CorsConfig {
    @Bean
    public WebMvcConfigurer corsConfigurer() {
        return new WebMvcConfigurer() {
            @Override
            public void addCorsMappings(CorsRegistry registry) {
                registry.addMapping("/**")
                        .allowedOrigins("http://localhost:3050")
                        .allowedMethods("GET", "POST", "PUT", "DELETE", "OPTIONS")
                        .allowedHeaders("*")
                        .allowCredentials(true);
            }
        };
    }
}
```

Created by Danylo Rechkin ("quickell") <3
