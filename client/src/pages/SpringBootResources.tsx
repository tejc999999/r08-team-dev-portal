// SpringBoot基礎のリソースコンテンツ定義
export const springBootResources = [
  {
    id: 1,
    title: "SpringBoot概要",
    description: "SpringBootとは何か、その特徴と利点を理解する",
    duration: "20分",
    content: `
## SpringBoot概要

### SpringBootとは
SpringBootは、Springフレームワークをベースにした、スタンドアロンで本番レベルのSpringアプリケーションを簡単に作成できるフレームワークです。

### 主な特徴
- **自動設定**: 依存関係に基づいて自動的にSpringアプリケーションを設定
- **スタンドアロン**: 埋め込みTomcatサーバーを含み、単独で実行可能
- **本番対応**: メトリクス、ヘルスチェック、監視機能を備えている
- **シンプルな設定**: application.propertiesまたはapplication.ymlで簡単に設定

### SpringBootの利点
1. 開発速度の向上
2. 設定の簡素化
3. 本番環境への対応が容易
4. マイクロサービスアーキテクチャへの対応

### バージョン情報
- 推奨バージョン: Spring Boot 3.x
- Java バージョン: Java 21以上

### 学習ロードマップ
1. SpringBoot概要（このセッション）
2. ビルドツール（Maven/Gradle）
3. 最初のアプリ作成
4. REST API演習
5. Spring MVC演習
6. SpringDI演習
7. Thymeleaf演習
8. REST API演習2
9. Spring Data演習
10. SpringValidation演習
11. SpringSecurity演習
    `
  },
  {
    id: 2,
    title: "ビルドツール（Maven/Gradle）",
    description: "MavenとGradleの基本と使い分けを学ぶ",
    duration: "20分",
    content: `
## ビルドツール（Maven/Gradle）

### Mavenとは
Mavenは、プロジェクトの構築、テスト、デプロイを自動化するビルドツールです。

#### Mavenの特徴
- **宣言的な設定**: pom.xmlで依存関係と設定を定義
- **標準的なプロジェクト構造**: 慣例に従うことで設定を最小化
- **豊富なプラグイン**: コンパイル、テスト、デプロイなど様々な機能を提供

#### pom.xmlの基本構造
\`\`\`xml
<project>
  <modelVersion>4.0.0</modelVersion>
  <groupId>com.example</groupId>
  <artifactId>my-app</artifactId>
  <version>1.0-SNAPSHOT</version>
  <dependencies>
    <dependency>
      <groupId>org.springframework.boot</groupId>
      <artifactId>spring-boot-starter-web</artifactId>
    </dependency>
  </dependencies>
</project>
\`\`\`

### Gradleとは
Gradleは、Mavenよりも柔軟で高速なビルドツールです。

#### Gradleの特徴
- **スクリプト的な設定**: build.gradleでGroovyまたはKotlinで記述
- **高速なビルド**: インクリメンタルビルドにより高速化
- **マルチプロジェクト対応**: 複数のプロジェクトを効率的に管理

#### build.gradleの基本構造
\`\`\`gradle
plugins {
  id 'java'
  id 'org.springframework.boot' version '3.x.x'
}

dependencies {
  implementation 'org.springframework.boot:spring-boot-starter-web'
}
\`\`\`

### Maven vs Gradle
| 項目 | Maven | Gradle |
|------|-------|--------|
| 設定方式 | XML | Groovy/Kotlin |
| 学習曲線 | 緩い | 急 |
| ビルド速度 | 遅い | 高速 |
| 柔軟性 | 低い | 高い |

### 学校内環境での設定
学校内のプロキシサーバー（172.17.0.2:80）を使用する場合は、以下の設定が必要です。

#### Mavenの場合
~/.m2/settings.xmlに以下を追加：
\`\`\`xml
<proxy>
  <id>school-proxy</id>
  <active>true</active>
  <protocol>http</protocol>
  <host>172.17.0.2</host>
  <port>80</port>
</proxy>
\`\`\`

#### Gradleの場合
gradle.propertiesに以下を追加：
\`\`\`properties
systemProp.http.proxyHost=172.17.0.2
systemProp.http.proxyPort=80
\`\`\`
    `
  },
  {
    id: 3,
    title: "最初のアプリ作成",
    description: "SpringBootで最初のアプリケーションを作成する",
    duration: "30分",
    content: `
## 最初のアプリ作成

### プロジェクト作成手順

#### 1. Spring Initializrでプロジェクトを生成
1. https://start.spring.io にアクセス
2. 以下の設定を選択：
   - Project: Maven Project
   - Language: Java
   - Spring Boot: 3.x.x
   - Group: com.example
   - Artifact: hello-world
   - Packaging: Jar
   - Java: 21
3. Dependencies: Spring Web を追加
4. Generate をクリック

#### 2. プロジェクトを解凍してIDEで開く
\`\`\`bash
unzip hello-world.zip
cd hello-world
\`\`\`

#### 3. メインクラスを確認
\`\`\`java
package com.example.helloworld;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class HelloWorldApplication {
  public static void main(String[] args) {
    SpringApplication.run(HelloWorldApplication.class, args);
  }
}
\`\`\`

#### 4. コントローラーを作成
\`\`\`java
package com.example.helloworld;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class HelloController {
  @GetMapping("/")
  public String hello() {
    return "Hello, World!";
  }
}
\`\`\`

#### 5. アプリケーションを実行
\`\`\`bash
mvn spring-boot:run
\`\`\`

#### 6. ブラウザで確認
http://localhost:8080 にアクセスして、"Hello, World!" が表示されることを確認

### トラブルシューティング
- **ポート8080が既に使用されている場合**: application.propertiesに server.port=8081 を追加
- **プロキシエラーが発生する場合**: Maven/Gradleのプロキシ設定を確認
    `
  },
  {
    id: 4,
    title: "REST API演習",
    description: "RESTful APIの基本と実装方法を学ぶ",
    duration: "30分",
    content: `
## REST API演習

### RESTとは
REST (Representational State Transfer) は、Web APIの設計原則です。

#### RESTの原則
1. **リソース指向**: URLはリソースを表す
2. **HTTPメソッド**: GET、POST、PUT、DELETE を適切に使用
3. **ステートレス**: サーバーがクライアント状態を保持しない
4. **キャッシュ可能**: レスポンスをキャッシュ可能にする

### REST APIの実装

#### ユーザー管理APIの例

**1. ユーザークラスの作成**
\`\`\`java
package com.example.api.model;

public class User {
  private Long id;
  private String name;
  private String email;

  // コンストラクタ、ゲッター、セッター
  public User(Long id, String name, String email) {
    this.id = id;
    this.name = name;
    this.email = email;
  }

  public Long getId() { return id; }
  public String getName() { return name; }
  public String getEmail() { return email; }
}
\`\`\`

**2. コントローラーの作成**
\`\`\`java
package com.example.api.controller;

import org.springframework.web.bind.annotation.*;
import com.example.api.model.User;
import java.util.*;

@RestController
@RequestMapping("/api/users")
public class UserController {
  private List<User> users = new ArrayList<>();

  // ユーザー一覧取得（GET）
  @GetMapping
  public List<User> getAllUsers() {
    return users;
  }

  // 特定のユーザーを取得（GET）
  @GetMapping("/{id}")
  public User getUserById(@PathVariable Long id) {
    return users.stream()
      .filter(u -> u.getId().equals(id))
      .findFirst()
      .orElse(null);
  }

  // ユーザーを作成（POST）
  @PostMapping
  public User createUser(@RequestBody User user) {
    users.add(user);
    return user;
  }

  // ユーザーを更新（PUT）
  @PutMapping("/{id}")
  public User updateUser(@PathVariable Long id, @RequestBody User user) {
    users.removeIf(u -> u.getId().equals(id));
    users.add(user);
    return user;
  }

  // ユーザーを削除（DELETE）
  @DeleteMapping("/{id}")
  public void deleteUser(@PathVariable Long id) {
    users.removeIf(u -> u.getId().equals(id));
  }
}
\`\`\`

### テスト方法
curlコマンドを使用してAPIをテスト：

\`\`\`bash
# ユーザー一覧取得
curl http://localhost:8080/api/users

# ユーザー作成
curl -X POST http://localhost:8080/api/users -H 'Content-Type: application/json' -d '{"id":1,"name":"太郎","email":"taro@example.com"}'

# 特定のユーザーを取得
curl http://localhost:8080/api/users/1

# ユーザーを更新
curl -X PUT http://localhost:8080/api/users/1 -H 'Content-Type: application/json' -d '{"id":1,"name":"太郎2","email":"taro2@example.com"}'}

# ユーザーを削除
curl -X DELETE http://localhost:8080/api/users/1
\`\`\`
    `
  }
];
