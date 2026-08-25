// SpringBoot基礎のリソースコンテンツ定義（Part 2）
export const springBootResources2 = [
  {
    id: 5,
    title: "Spring MVC演習",
    description: "Spring MVCパターンの理解と実装",
    duration: "30分",
    content: `
## Spring MVC演習

### MVCパターンとは
MVC (Model-View-Controller) は、アプリケーションを3つの層に分離する設計パターンです。

- **Model**: ビジネスロジックとデータを管理
- **View**: ユーザーに表示するUI
- **Controller**: ユーザーの入力を受け取り、ModelとViewを制御

### SpringBootでのMVC実装

#### 1. Thymeleafテンプレートエンジンの追加
pom.xmlに以下を追加：
\`\`\`xml
<dependency>
  <groupId>org.springframework.boot</groupId>
  <artifactId>spring-boot-starter-thymeleaf</artifactId>
</dependency>
\`\`\`

#### 2. Modelクラスの作成
\`\`\`java
package com.example.mvc.model;

public class Product {
  private Long id;
  private String name;
  private double price;

  public Product(Long id, String name, double price) {
    this.id = id;
    this.name = name;
    this.price = price;
  }

  // ゲッター、セッター
  public Long getId() { return id; }
  public String getName() { return name; }
  public double getPrice() { return price; }
}
\`\`\`

#### 3. Controllerの作成
\`\`\`java
package com.example.mvc.controller;

import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;
import com.example.mvc.model.Product;
import java.util.*;

@Controller
public class ProductController {
  @GetMapping("/products")
  public String listProducts(Model model) {
    List<Product> products = Arrays.asList(
      new Product(1L, "ノートPC", 100000),
      new Product(2L, "マウス", 3000),
      new Product(3L, "キーボード", 8000)
    );
    model.addAttribute("products", products);
    return "products";
  }
}
\`\`\`

#### 4. Viewテンプレートの作成
src/main/resources/templates/products.html:
\`\`\`html
<!DOCTYPE html>
<html xmlns:th="http://www.thymeleaf.org">
<head>
  <title>商品一覧</title>
</head>
<body>
  <h1>商品一覧</h1>
  <table border="1">
    <tr>
      <th>ID</th>
      <th>商品名</th>
      <th>価格</th>
    </tr>
    <tr th:each="product : \${products}">
      <td th:text="\${product.id}"></td>
      <td th:text="\${product.name}"></td>
      <td th:text="\${product.price}"></td>
    </tr>
  </table>
</body>
</html>
\`\`\`

### 実行とテスト
http://localhost:8080/products にアクセスして、商品一覧が表示されることを確認
    `
  },
  {
    id: 6,
    title: "SpringDI演習",
    description: "依存性注入（DI）の理解と実装",
    duration: "30分",
    content: `
## SpringDI演習

### 依存性注入（DI）とは
DI (Dependency Injection) は、オブジェクトが必要とする依存関係を外部から注入する設計パターンです。

### DIの利点
- **テストが容易**: モックオブジェクトを注入できる
- **保守性の向上**: 依存関係が明確になる
- **疎結合**: クラス間の結合度が低くなる

### Springでの実装

#### 1. インターフェースの定義
\`\`\`java
package com.example.di.service;

public interface EmailService {
  void sendEmail(String to, String message);
}
\`\`\`

#### 2. 実装クラスの作成
\`\`\`java
package com.example.di.service.impl;

import org.springframework.stereotype.Service;
import com.example.di.service.EmailService;

@Service
public class EmailServiceImpl implements EmailService {
  @Override
  public void sendEmail(String to, String message) {
    System.out.println("Sending email to: " + to);
    System.out.println("Message: " + message);
  }
}
\`\`\`

#### 3. DIを使用するクラス
\`\`\`java
package com.example.di.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import com.example.di.service.EmailService;

@RestController
@RequestMapping("/email")
public class EmailController {
  @Autowired
  private EmailService emailService;

  @PostMapping("/send")
  public String sendEmail(@RequestParam String to, @RequestParam String message) {
    emailService.sendEmail(to, message);
    return "Email sent successfully";
  }
}
\`\`\`

### DIの3つの方式
1. **フィールド注入**: @Autowiredをフィールドに付与
2. **コンストラクタ注入**: コンストラクタのパラメータに注入
3. **セッター注入**: セッターメソッドに注入

#### コンストラクタ注入の例（推奨）
\`\`\`java
@RestController
public class EmailController {
  private final EmailService emailService;

  public EmailController(EmailService emailService) {
    this.emailService = emailService;
  }
}
\`\`\`
    `
  },
  {
    id: 7,
    title: "Thymeleaf演習",
    description: "Thymeleafテンプレートエンジンの使用方法",
    duration: "30分",
    content: `
## Thymeleaf演習

### Thymeleafとは
Thymeleafは、JavaベースのテンプレートエンジンでSpringBootと統合されています。

### 主な特徴
- **自然なテンプレート構文**: HTMLファイルとして直接開くことができる
- **Spring統合**: SpEL（Spring Expression Language）をサポート
- **国際化対応**: i18nをサポート

### 基本的な使用方法

#### 1. 変数の表示
\`\`\`html
<p th:text="\${message}">Default message</p>
\`\`\`

#### 2. リストの繰り返し
\`\`\`html
<ul>
  <li th:each="item : \${items}" th:text="\${item}">Item</li>
</ul>
\`\`\`

#### 3. 条件分岐
\`\`\`html
<div th:if="\${user != null}">
  <p>Welcome, <span th:text="\${user.name}">User</span></p>
</div>
<div th:unless="\${user != null}">
  <p>Please login</p>
</div>
\`\`\`

#### 4. リンクの生成
\`\`\`html
<a th:href="@{/products/{id}(id=\${product.id})}">View Product</a>
\`\`\`

#### 5. フォーム処理
\`\`\`html
<form th:action="@{/products}" th:object="\${product}" method="post">
  <input type="text" th:field="*{name}" />
  <input type="number" th:field="*{price}" />
  <button type="submit">Save</button>
</form>
\`\`\`

#### 6. 国際化（i18n）
messages.propertiesに定義：
\`\`\`properties
welcome.message=Welcome to our application
\`\`\`

テンプレートで使用：
\`\`\`html
<p th:text="#{welcome.message}">Welcome</p>
\`\`\`

### 演習課題
1. 商品情報を表示するテンプレートを作成
2. リストから特定の商品を選択して詳細表示
3. フォームで新しい商品を追加
    `
  },
  {
    id: 8,
    title: "REST API演習2",
    description: "より高度なREST APIの実装",
    duration: "30分",
    content: `
## REST API演習2

### 高度なREST API設計

#### 1. ページネーション
\`\`\`java
@GetMapping
public Page<User> getAllUsers(
  @RequestParam(defaultValue = "0") int page,
  @RequestParam(defaultValue = "10") int size) {
  return userService.findAll(PageRequest.of(page, size));
}
\`\`\`

#### 2. フィルタリングと検索
\`\`\`java
@GetMapping("/search")
public List<User> searchUsers(
  @RequestParam(required = false) String name,
  @RequestParam(required = false) String email) {
  return userService.search(name, email);
}
\`\`\`

#### 3. HTTPステータスコードの適切な使用
\`\`\`java
@PostMapping
public ResponseEntity<User> createUser(@RequestBody User user) {
  User created = userService.save(user);
  return ResponseEntity.status(HttpStatus.CREATED).body(created);
}

@GetMapping("/{id}")
public ResponseEntity<User> getUserById(@PathVariable Long id) {
  return userService.findById(id)
    .map(ResponseEntity::ok)
    .orElse(ResponseEntity.notFound().build());
}
\`\`\`

#### 4. エラーハンドリング
\`\`\`java
@ExceptionHandler(ResourceNotFoundException.class)
public ResponseEntity<ErrorResponse> handleNotFound(ResourceNotFoundException e) {
  ErrorResponse error = new ErrorResponse("NOT_FOUND", e.getMessage());
  return ResponseEntity.status(HttpStatus.NOT_FOUND).body(error);
}
\`\`\`

#### 5. バージョニング
\`\`\`java
@RestController
@RequestMapping("/api/v1/users")
public class UserControllerV1 { }

@RestController
@RequestMapping("/api/v2/users")
public class UserControllerV2 { }
\`\`\`

### ベストプラクティス
- RESTful URLの設計
- 適切なHTTPメソッドの使用
- ステータスコードの正確な使用
- エラーレスポンスの統一
- APIドキュメンテーション（Swagger/OpenAPI）
    `
  }
];
