// SpringBoot基礎のリソースコンテンツ定義（Part 3）
export const springBootResources3 = [
  {
    id: 9,
    title: "Spring Data演習",
    description: "データベースアクセスの簡素化",
    duration: "30分",
    content: `
## Spring Data演習

### Spring Dataとは
Spring Dataは、データベースアクセスを簡素化するフレームワークです。

### 主な特徴
- **リポジトリパターン**: データアクセス層を抽象化
- **自動実装**: CRUDメソッドを自動生成
- **クエリメソッド**: メソッド名からクエリを自動生成

### セットアップ

#### 1. 依存関係の追加
pom.xmlに以下を追加：
\`\`\`xml
<dependency>
  <groupId>org.springframework.boot</groupId>
  <artifactId>spring-boot-starter-data-jpa</artifactId>
</dependency>
<dependency>
  <groupId>com.h2database</groupId>
  <artifactId>h2</artifactId>
  <scope>runtime</scope>
</dependency>
\`\`\`

#### 2. エンティティクラスの作成
\`\`\`java
package com.example.data.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "users")
public class User {
  @Id
  @GeneratedValue(strategy = GenerationType.IDENTITY)
  private Long id;

  @Column(nullable = false)
  private String name;

  @Column(unique = true, nullable = false)
  private String email;

  // コンストラクタ、ゲッター、セッター
  public User() {}

  public User(String name, String email) {
    this.name = name;
    this.email = email;
  }

  public Long getId() { return id; }
  public String getName() { return name; }
  public String getEmail() { return email; }
  public void setName(String name) { this.name = name; }
  public void setEmail(String email) { this.email = email; }
}
\`\`\`

#### 3. リポジトリインターフェースの作成
\`\`\`java
package com.example.data.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.example.data.entity.User;
import java.util.List;
import java.util.Optional;

public interface UserRepository extends JpaRepository<User, Long> {
  Optional<User> findByEmail(String email);
  List<User> findByNameContaining(String name);
}
\`\`\`

#### 4. サービスクラスの作成
\`\`\`java
package com.example.data.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import com.example.data.entity.User;
import com.example.data.repository.UserRepository;
import java.util.List;
import java.util.Optional;

@Service
public class UserService {
  @Autowired
  private UserRepository userRepository;

  public User save(User user) {
    return userRepository.save(user);
  }

  public Optional<User> findById(Long id) {
    return userRepository.findById(id);
  }

  public List<User> findAll() {
    return userRepository.findAll();
  }

  public void delete(Long id) {
    userRepository.deleteById(id);
  }
}
\`\`\`

#### 5. application.propertiesの設定
\`\`\`properties
spring.datasource.url=jdbc:h2:mem:testdb
spring.datasource.driverClassName=org.h2.Driver
spring.jpa.database-platform=org.hibernate.dialect.H2Dialect
spring.jpa.hibernate.ddl-auto=create-drop
spring.h2.console.enabled=true
\`\`\`

### クエリメソッドの例
\`\`\`java
// findByメソッド
User user = userRepository.findByEmail("user@example.com").orElse(null);

// Containingメソッド
List<User> users = userRepository.findByNameContaining("太郎");

// カスタムクエリ
@Query("SELECT u FROM User u WHERE u.email = :email")
User findUserByEmail(@Param("email") String email);
\`\`\`
    `
  },
  {
    id: 10,
    title: "SpringValidation演習",
    description: "入力値の検証とバリデーション",
    duration: "30分",
    content: `
## SpringValidation演習

### バリデーションとは
バリデーションは、入力データが要件を満たしているかを確認するプロセスです。

### Spring Validationの特徴
- **アノテーションベース**: @Validatedアノテーションで簡単に有効化
- **カスタムバリデーター**: 独自のバリデーションロジックを実装可能
- **エラーメッセージ**: 多言語対応のエラーメッセージ

### 基本的な使用方法

#### 1. 依存関係の追加
pom.xmlに以下を追加：
\`\`\`xml
<dependency>
  <groupId>org.springframework.boot</groupId>
  <artifactId>spring-boot-starter-validation</artifactId>
</dependency>
\`\`\`

#### 2. バリデーションアノテーションの使用
\`\`\`java
package com.example.validation.model;

import jakarta.validation.constraints.*;

public class User {
  @NotBlank(message = "名前は必須です")
  private String name;

  @Email(message = "有効なメールアドレスを入力してください")
  private String email;

  @Min(value = 18, message = "18歳以上である必要があります")
  private int age;

  @Pattern(regexp = "^[0-9]{10}$", message = "電話番号は10桁である必要があります")
  private String phone;

  // ゲッター、セッター
}
\`\`\`

#### 3. コントローラーでのバリデーション
\`\`\`java
package com.example.validation.controller;

import org.springframework.web.bind.annotation.*;
import jakarta.validation.Valid;
import com.example.validation.model.User;

@RestController
@RequestMapping("/users")
public class UserController {
  @PostMapping
  public String createUser(@Valid @RequestBody User user) {
    return "User created: " + user.getName();
  }
}
\`\`\`

#### 4. エラーハンドリング
\`\`\`java
@ExceptionHandler(MethodArgumentNotValidException.class)
public ResponseEntity<Map<String, String>> handleValidationExceptions(
  MethodArgumentNotValidException ex) {
  Map<String, String> errors = new HashMap<>();
  ex.getBindingResult().getFieldErrors().forEach(error ->
    errors.put(error.getField(), error.getDefaultMessage())
  );
  return ResponseEntity.badRequest().body(errors);
}
\`\`\`

### よく使うバリデーションアノテーション
| アノテーション | 説明 |
|---------------|------|
| @NotNull | nullでないことを確認 |
| @NotBlank | 空白でないことを確認 |
| @NotEmpty | 空でないことを確認 |
| @Min | 最小値を確認 |
| @Max | 最大値を確認 |
| @Email | メールアドレス形式を確認 |
| @Pattern | 正規表現パターンを確認 |
| @Size | サイズ（文字列の長さなど）を確認 |

### カスタムバリデーター
\`\`\`java
@Target({ElementType.FIELD})
@Retention(RetentionPolicy.RUNTIME)
@Constraint(validatedBy = PhoneValidator.class)
public @interface ValidPhone {
  String message() default "Invalid phone number";
  Class<?>[] groups() default {};
  Class<? extends Payload>[] payload() default {};
}

public class PhoneValidator implements ConstraintValidator<ValidPhone, String> {
  @Override
  public boolean isValid(String value, ConstraintValidatorContext context) {
    return value != null && value.matches("^[0-9]{10}$");
  }
}
\`\`\`
    `
  },
  {
    id: 11,
    title: "SpringSecurity演習",
    description: "認証と認可の実装",
    duration: "30分",
    content: `
## SpringSecurity演習

### Spring Securityとは
Spring Securityは、Springアプリケーションのセキュリティを提供するフレームワークです。

### 主な機能
- **認証**: ユーザーが本人であることを確認
- **認可**: ユーザーが特定のリソースにアクセスする権限があるかを確認
- **CSRF対策**: クロスサイトリクエストフォージェリ攻撃を防止

### セットアップ

#### 1. 依存関係の追加
pom.xmlに以下を追加：
\`\`\`xml
<dependency>
  <groupId>org.springframework.boot</groupId>
  <artifactId>spring-boot-starter-security</artifactId>
</dependency>
\`\`\`

#### 2. セキュリティ設定クラスの作成
\`\`\`java
package com.example.security.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.web.SecurityFilterChain;

@Configuration
@EnableWebSecurity
public class SecurityConfig {
  @Bean
  public SecurityFilterChain filterChain(HttpSecurity http) throws Exception {
    http
      .authorizeHttpRequests(authz -> authz
        .requestMatchers("/", "/public/**").permitAll()
        .requestMatchers("/admin/**").hasRole("ADMIN")
        .anyRequest().authenticated()
      )
      .formLogin(form -> form
        .loginPage("/login")
        .permitAll()
      )
      .logout(logout -> logout.permitAll());
    return http.build();
  }
}
\`\`\`

#### 3. ユーザーの定義
\`\`\`java
package com.example.security.config;

import org.springframework.context.annotation.Bean;
import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.provisioning.InMemoryUserDetailsManager;

@Bean
public UserDetailsService userDetailsService() {
  UserDetails user = User.builder()
    .username("user")
    .password(passwordEncoder().encode("password"))
    .roles("USER")
    .build();

  UserDetails admin = User.builder()
    .username("admin")
    .password(passwordEncoder().encode("admin"))
    .roles("ADMIN")
    .build();

  return new InMemoryUserDetailsManager(user, admin);
}

@Bean
public PasswordEncoder passwordEncoder() {
  return new BCryptPasswordEncoder();
}
\`\`\`

#### 4. ロールベースのアクセス制御
\`\`\`java
@RestController
@RequestMapping("/api")
public class ApiController {
  @GetMapping("/public")
  public String publicEndpoint() {
    return "Public data";
  }

  @GetMapping("/user")
  @PreAuthorize("hasRole('USER')")
  public String userEndpoint() {
    return "User data";
  }

  @GetMapping("/admin")
  @PreAuthorize("hasRole('ADMIN')")
  public String adminEndpoint() {
    return "Admin data";
  }
}
\`\`\`

### ベストプラクティス
- パスワードは必ずハッシュ化して保存
- 強力なパスワードポリシーを実装
- HTTPS通信を使用
- セッションタイムアウトを設定
- CSRF対策を有効化
    `
  }
];
