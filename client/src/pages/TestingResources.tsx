// 自動テスト関連のリソースコンテンツ定義
export const junitResources = [
  {
    id: 1,
    title: "テスト概念",
    description: "ソフトウェアテストの基本概念を理解する",
    duration: "20分",
    content: `
## テスト概念

### ソフトウェアテストとは
ソフトウェアテストは、プログラムが要件を満たしているか、正しく動作するかを確認するプロセスです。

### テストの重要性
- **品質保証**: バグを早期に発見
- **リスク軽減**: 本番環境でのエラーを防止
- **保守性向上**: コード変更時の影響範囲を把握
- **ドキュメント**: テストがコードの仕様書になる

### テストの種類

#### 1. ユニットテスト
- **対象**: 単一のメソッドやクラス
- **範囲**: 最小単位の機能
- **実行速度**: 高速
- **例**: 計算機の加算メソッドのテスト

#### 2. 統合テスト
- **対象**: 複数のコンポーネント
- **範囲**: コンポーネント間の連携
- **実行速度**: 中程度
- **例**: データベースとのやり取りを含むテスト

#### 3. システムテスト
- **対象**: システム全体
- **範囲**: エンドツーエンドの機能
- **実行速度**: 遅い
- **例**: ユーザーシナリオのテスト

#### 4. 受け入れテスト
- **対象**: ビジネス要件
- **範囲**: ユーザー視点での機能
- **実行速度**: 遅い
- **例**: 顧客が指定した条件でのテスト

### テストピラミッド
\`\`\`
    /\\
   /  \\  システムテスト（少数）
  /____\\
 /      \\
/        \\ 統合テスト（中程度）
/__________\\
/          \\
/            \\ ユニットテスト（多数）
/______________\\
\`\`\`

### テスト駆動開発（TDD）
TDD は、テストを先に書いて、その後実装するアプローチです。

1. **Red**: テストを書いて実行（失敗する）
2. **Green**: テストが通るように実装
3. **Refactor**: コードを改善

### テストの自動化の利点
- 繰り返し実行が容易
- 人的ミスが減少
- 継続的インテグレーションに対応
- 開発速度の向上
    `
  },
  {
    id: 2,
    title: "テスト作成",
    description: "JUnitを使用したテストコードの作成方法",
    duration: "25分",
    content: `
## テスト作成（JUnit）

### JUnitとは
JUnitは、Javaのユニットテストフレームワークです。

### セットアップ

#### 1. 依存関係の追加
pom.xmlに以下を追加：
\`\`\`xml
<dependency>
  <groupId>org.junit.jupiter</groupId>
  <artifactId>junit-jupiter</artifactId>
  <scope>test</scope>
</dependency>
\`\`\`

### 基本的なテストの作成

#### 1. テスト対象クラス
\`\`\`java
package com.example.calculator;

public class Calculator {
  public int add(int a, int b) {
    return a + b;
  }

  public int subtract(int a, int b) {
    return a - b;
  }

  public int multiply(int a, int b) {
    return a * b;
  }

  public double divide(int a, int b) {
    if (b == 0) {
      throw new IllegalArgumentException("0で除算することはできません");
    }
    return (double) a / b;
  }
}
\`\`\`

#### 2. テストクラスの作成
\`\`\`java
package com.example.calculator;

import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.*;

public class CalculatorTest {
  private Calculator calculator = new Calculator();

  @Test
  public void testAdd() {
    int result = calculator.add(2, 3);
    assertEquals(5, result);
  }

  @Test
  public void testSubtract() {
    int result = calculator.subtract(5, 3);
    assertEquals(2, result);
  }

  @Test
  public void testMultiply() {
    int result = calculator.multiply(4, 5);
    assertEquals(20, result);
  }

  @Test
  public void testDivide() {
    double result = calculator.divide(10, 2);
    assertEquals(5.0, result);
  }

  @Test
  public void testDivideByZero() {
    assertThrows(IllegalArgumentException.class, () -> {
      calculator.divide(10, 0);
    });
  }
}
\`\`\`

### よく使うアサーション
| メソッド | 説明 |
|---------|------|
| assertEquals(expected, actual) | 値が等しいことを確認 |
| assertTrue(condition) | 条件がtrueであることを確認 |
| assertFalse(condition) | 条件がfalseであることを確認 |
| assertNull(object) | オブジェクトがnullであることを確認 |
| assertNotNull(object) | オブジェクトがnullでないことを確認 |
| assertThrows(exception, executable) | 例外が発生することを確認 |
| assertArrayEquals(expected, actual) | 配列が等しいことを確認 |

### テストのライフサイクル

#### @BeforeEach
各テストメソッドの前に実行：
\`\`\`java
@BeforeEach
public void setUp() {
  calculator = new Calculator();
}
\`\`\`

#### @AfterEach
各テストメソッドの後に実行：
\`\`\`java
@AfterEach
public void tearDown() {
  calculator = null;
}
\`\`\`

#### @BeforeAll
全テストの前に1回だけ実行：
\`\`\`java
@BeforeAll
public static void setUpAll() {
  System.out.println("テスト開始");
}
\`\`\`

#### @AfterAll
全テストの後に1回だけ実行：
\`\`\`java
@AfterAll
public static void tearDownAll() {
  System.out.println("テスト終了");
}
\`\`\`

### パラメータ化テスト
複数の入力値でテストを実行：
\`\`\`java
@ParameterizedTest
@ValueSource(ints = {1, 2, 3, 4, 5})
public void testPositiveNumbers(int number) {
  assertTrue(number > 0);
}
\`\`\`
    `
  },
  {
    id: 3,
    title: "テスト実装",
    description: "実践的なテストコードの実装",
    duration: "35分",
    content: `
## テスト実装

### 実践的なテスト例

#### 1. UserServiceのテスト
\`\`\`java
package com.example.service;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.*;
import com.example.entity.User;
import com.example.repository.UserRepository;
import org.mockito.Mock;
import org.mockito.MockitoAnnotations;

public class UserServiceTest {
  @Mock
  private UserRepository userRepository;

  private UserService userService;

  @BeforeEach
  public void setUp() {
    MockitoAnnotations.openMocks(this);
    userService = new UserService(userRepository);
  }

  @Test
  public void testCreateUser() {
    User user = new User("John", "john@example.com");
    userService.save(user);
    
    assertNotNull(user.getId());
    assertEquals("John", user.getName());
  }

  @Test
  public void testFindUserByEmail() {
    User user = new User("Jane", "jane@example.com");
    userService.save(user);
    
    User found = userService.findByEmail("jane@example.com");
    assertNotNull(found);
    assertEquals("Jane", found.getName());
  }

  @Test
  public void testUserNotFound() {
    User found = userService.findByEmail("notfound@example.com");
    assertNull(found);
  }
}
\`\`\`

#### 2. Mockitoを使用したテスト
\`\`\`java
import org.mockito.Mockito;
import static org.mockito.Mockito.*;

@Test
public void testEmailService() {
  EmailService emailService = mock(EmailService.class);
  
  // メソッドの呼び出しをモック
  when(emailService.sendEmail("test@example.com", "Hello"))
    .thenReturn(true);
  
  // テスト実行
  boolean result = emailService.sendEmail("test@example.com", "Hello");
  
  // 検証
  assertTrue(result);
  verify(emailService, times(1)).sendEmail("test@example.com", "Hello");
}
\`\`\`

#### 3. テストカバレッジの確認
JaCoCoプラグインを使用：
\`\`\`xml
<plugin>
  <groupId>org.jacoco</groupId>
  <artifactId>jacoco-maven-plugin</artifactId>
  <version>0.8.8</version>
  <executions>
    <execution>
      <goals>
        <goal>prepare-agent</goal>
      </goals>
    </execution>
    <execution>
      <id>report</id>
      <phase>test</phase>
      <goals>
        <goal>report</goal>
      </goals>
    </execution>
  </executions>
</plugin>
\`\`\`

### テストのベストプラクティス
1. **テスト名は明確に**: testAddNumbers()より、testAddTwoPositiveNumbers()が良い
2. **1つのテストで1つのことをテスト**: 複数の条件をテストしない
3. **テストデータは明確に**: マジックナンバーを避ける
4. **テストは独立させる**: テスト間に依存関係を持たせない
5. **テストの実行順序に依存しない**: どの順序で実行されても通る

### テスト駆動開発（TDD）のサイクル
1. 失敗するテストを書く（Red）
2. テストが通るように実装（Green）
3. コードをリファクタリング（Refactor）
    `
  }
];

export const mockMvcResources = [
  {
    id: 1,
    title: "テスト概念",
    description: "統合テストとMockMVCの基本概念",
    duration: "20分",
    content: `
## 統合テスト概念（MockMVC/DBSetup）

### 統合テストとは
統合テストは、複数のコンポーネントが正しく連携しているかを確認するテストです。

### MockMVCとは
MockMVCは、Spring MVCアプリケーションの統合テストを行うためのツールです。

### 主な特徴
- **サーバーを起動しない**: テスト速度が高速
- **HTTPリクエスト/レスポンスをシミュレート**: ブラウザのように動作
- **DBSetupとの組み合わせ**: データベースのセットアップが容易

### テストの層別
- **ユニットテスト**: 単一メソッドのテスト
- **統合テスト**: コンポーネント間のテスト（MockMVC）
- **E2Eテスト**: システム全体のテスト

### DBSetupとは
DBSetupは、テスト用のデータベースをセットアップするライブラリです。

### 学校内環境でのテスト実行
学校内のプロキシサーバー（172.17.0.2:80）を使用する場合、以下の設定が必要です。

#### Maven設定
\`\`\`xml
<proxy>
  <id>school-proxy</id>
  <active>true</active>
  <protocol>http</protocol>
  <host>172.17.0.2</host>
  <port>80</port>
</proxy>
\`\`\`

#### Gradle設定
\`\`\`properties
systemProp.http.proxyHost=172.17.0.2
systemProp.http.proxyPort=80
\`\`\`
    `
  },
  {
    id: 2,
    title: "テスト作成",
    description: "MockMVCとDBSetupを使用したテスト作成",
    duration: "25分",
    content: `
## MockMVCとDBSetupを使用したテスト作成

### セットアップ

#### 1. 依存関係の追加
\`\`\`xml
<dependency>
  <groupId>org.springframework.boot</groupId>
  <artifactId>spring-boot-starter-test</artifactId>
  <scope>test</scope>
</dependency>
<dependency>
  <groupId>com.ninja-squad</groupId>
  <artifactId>DbSetup</artifactId>
  <version>2.1.0</version>
  <scope>test</scope>
</dependency>
<dependency>
  <groupId>com.h2database</groupId>
  <artifactId>h2</artifactId>
  <scope>test</scope>
</dependency>
\`\`\`

### MockMVCを使用したテスト

#### 1. コントローラーのテスト
\`\`\`java
package com.example.controller;

import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.web.servlet.MockMvc;
import org.junit.jupiter.api.Test;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@SpringBootTest
@AutoConfigureMockMvc
public class UserControllerTest {
  @Autowired
  private MockMvc mockMvc;

  @Test
  public void testGetAllUsers() throws Exception {
    mockMvc.perform(get("/api/users"))
      .andExpect(status().isOk())
      .andExpect(jsonPath("$", hasSize(greaterThan(0))));
  }

  @Test
  public void testCreateUser() throws Exception {
    mockMvc.perform(post("/api/users")
      .contentType(MediaType.APPLICATION_JSON)
      .content("{\"name\":\"John\",\"email\":\"john@example.com\"}"))
      .andExpect(status().isCreated())
      .andExpect(jsonPath("$.name").value("John"));
  }

  @Test
  public void testGetUserById() throws Exception {
    mockMvc.perform(get("/api/users/1"))
      .andExpect(status().isOk())
      .andExpect(jsonPath("$.id").value(1));
  }

  @Test
  public void testUpdateUser() throws Exception {
    mockMvc.perform(put("/api/users/1")
      .contentType(MediaType.APPLICATION_JSON)
      .content("{\"name\":\"Jane\",\"email\":\"jane@example.com\"}"))
      .andExpect(status().isOk())
      .andExpect(jsonPath("$.name").value("Jane"));
  }

  @Test
  public void testDeleteUser() throws Exception {
    mockMvc.perform(delete("/api/users/1"))
      .andExpect(status().isNoContent());
  }
}
\`\`\`

### DBSetupを使用したテスト

#### 1. テストデータのセットアップ
\`\`\`java
package com.example.config;

import com.ninja_squad.dbsetup.DbSetup;
import com.ninja_squad.dbsetup.destination.DriverManagerDestination;
import com.ninja_squad.dbsetup.operation.Operation;
import static com.ninja_squad.dbsetup.Operations.*;

public class DbSetupHelper {
  public static void setupDatabase() {
    Operation operation = sequenceOf(
      deleteAllFrom("users"),
      insertInto("users")
        .columns("id", "name", "email")
        .values(1L, "John", "john@example.com")
        .values(2L, "Jane", "jane@example.com")
        .build()
    );

    DbSetup dbSetup = new DbSetup(
      new DriverManagerDestination("jdbc:h2:mem:testdb", "sa", ""),
      operation
    );
    dbSetup.launch();
  }
}
\`\`\`

#### 2. テストクラスでの使用
\`\`\`java
@SpringBootTest
@AutoConfigureMockMvc
public class UserIntegrationTest {
  @Autowired
  private MockMvc mockMvc;

  @BeforeEach
  public void setUp() {
    DbSetupHelper.setupDatabase();
  }

  @Test
  public void testGetUserWithSetupData() throws Exception {
    mockMvc.perform(get("/api/users/1"))
      .andExpect(status().isOk())
      .andExpect(jsonPath("$.name").value("John"));
  }
}
\`\`\`

### Flyway によるスキーマ管理
\`\`\`xml
<dependency>
  <groupId>org.flywaydb</groupId>
  <artifactId>flyway-core</artifactId>
</dependency>
\`\`\`

マイグレーションファイル（V1__Create_users_table.sql）：
\`\`\`sql
CREATE TABLE users (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(100) UNIQUE NOT NULL
);
\`\`\`
    `
  },
  {
    id: 3,
    title: "テスト実装",
    description: "実践的な統合テストの実装",
    duration: "35分",
    content: `
## 統合テスト実装

### 実践的な統合テスト例

#### 1. 認証を含むテスト
\`\`\`java
@SpringBootTest
@AutoConfigureMockMvc
public class AuthenticationTest {
  @Autowired
  private MockMvc mockMvc;

  @Test
  public void testLoginSuccess() throws Exception {
    mockMvc.perform(post("/login")
      .param("username", "user")
      .param("password", "password"))
      .andExpect(status().isOk())
      .andExpect(redirectedUrl("/"));
  }

  @Test
  public void testLoginFailure() throws Exception {
    mockMvc.perform(post("/login")
      .param("username", "user")
      .param("password", "wrongpassword"))
      .andExpect(status().isUnauthorized());
  }

  @Test
  public void testAccessProtectedResourceWithoutAuth() throws Exception {
    mockMvc.perform(get("/api/admin"))
      .andExpect(status().isUnauthorized());
  }

  @Test
  public void testAccessProtectedResourceWithAuth() throws Exception {
    mockMvc.perform(get("/api/admin")
      .with(httpBasic("admin", "admin")))
      .andExpect(status().isOk());
  }
}
\`\`\`

#### 2. バリデーションを含むテスト
\`\`\`java
@SpringBootTest
@AutoConfigureMockMvc
public class ValidationTest {
  @Autowired
  private MockMvc mockMvc;

  @Test
  public void testCreateUserWithInvalidEmail() throws Exception {
    mockMvc.perform(post("/api/users")
      .contentType(MediaType.APPLICATION_JSON)
      .content("{\"name\":\"John\",\"email\":\"invalid-email\"}"))
      .andExpect(status().isBadRequest())
      .andExpect(jsonPath("$.errors.email").exists());
  }

  @Test
  public void testCreateUserWithBlankName() throws Exception {
    mockMvc.perform(post("/api/users")
      .contentType(MediaType.APPLICATION_JSON)
      .content("{\"name\":\"\",\"email\":\"john@example.com\"}"))
      .andExpect(status().isBadRequest())
      .andExpect(jsonPath("$.errors.name").exists());
  }
}
\`\`\`

#### 3. トランザクション管理を含むテスト
\`\`\`java
@SpringBootTest
@AutoConfigureMockMvc
@Transactional
public class TransactionTest {
  @Autowired
  private MockMvc mockMvc;

  @Autowired
  private UserRepository userRepository;

  @Test
  public void testCreateAndVerifyUser() throws Exception {
    mockMvc.perform(post("/api/users")
      .contentType(MediaType.APPLICATION_JSON)
      .content("{\"name\":\"John\",\"email\":\"john@example.com\"}"))
      .andExpect(status().isCreated());

    User user = userRepository.findByEmail("john@example.com").orElse(null);
    assertNotNull(user);
    assertEquals("John", user.getName());
  }
}
\`\`\`

### テスト結果の確認
\`\`\`bash
# テスト実行
mvn test

# 特定のテストクラスを実行
mvn test -Dtest=UserControllerTest

# テストカバレッジレポート生成
mvn clean test jacoco:report
\`\`\`

### ベストプラクティス
1. **テストデータの独立性**: 各テストが独立したデータを使用
2. **テスト環境の分離**: 本番環境と異なるデータベースを使用
3. **トランザクション管理**: @Transactionalでロールバック
4. **エラーハンドリングのテスト**: 正常系だけでなく異常系もテスト
5. **パフォーマンス**: テストの実行時間を最小化
    `
  }
];
