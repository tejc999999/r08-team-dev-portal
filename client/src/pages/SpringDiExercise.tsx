import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowLeft, ChevronDown, ChevronUp, Copy, Check } from "lucide-react";
import { useLocation } from "wouter";
import { useState } from "react";

export default function SpringDiExercise() {
  const [, setLocation] = useLocation();
  const [expandedSections, setExpandedSections] = useState<{
    [key: string]: boolean;
  }>({
    concept: true,
    architecture: true,
    implementation: true,
  });

  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const toggleSection = (section: string) => {
    setExpandedSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }));
  };

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedCode(id);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  const CodeBlock = ({
    code,
    language,
    id,
  }: {
    code: string;
    language: string;
    id: string;
  }) => (
    <div className="bg-gray-900 text-gray-100 p-4 rounded-lg font-mono text-sm overflow-x-auto mb-4 relative">
      <button
        onClick={() => copyToClipboard(code, id)}
        className="absolute top-2 right-2 p-2 bg-gray-700 hover:bg-gray-600 rounded transition"
        title="コピー"
      >
        {copiedCode === id ? (
          <Check className="w-4 h-4 text-green-400" />
        ) : (
          <Copy className="w-4 h-4" />
        )}
      </button>
      <pre>{code}</pre>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* ヘッダー */}
        <div className="mb-8">
          <Button
            variant="outline"
            onClick={() => setLocation("/learning/2")}
            className="mb-6"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            学習ページに戻る
          </Button>
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            SpringDI演習
          </h1>
          <p className="text-lg text-gray-600">
            依存性注入（Dependency Injection）の基本概念から実装まで
          </p>
        </div>

        {/* 【内容1】プロジェクト作成 */}
        <Card className="mb-6 border-l-4 border-l-blue-500 shadow-lg">
          <div className="p-6">
            <button
              onClick={() => toggleSection("project")}
              className="w-full flex items-center justify-between hover:bg-gray-50 p-2 rounded transition"
            >
              <h2 className="text-2xl font-bold text-gray-900">
                【内容1】SpringBootプロジェクトを作成
              </h2>
              {expandedSections.project ? (
                <ChevronUp className="w-6 h-6" />
              ) : (
                <ChevronDown className="w-6 h-6" />
              )}
            </button>

            {expandedSections.project && (
              <div className="mt-6 space-y-4">
                <div>
                  <h3 className="text-xl font-semibold text-blue-700 mb-3">
                    ステップ1：VSCodeでSpringBootのプロジェクトを新規に作成
                  </h3>
                  <p className="text-gray-700 mb-3">
                    VSCodeのコマンドパレット（Ctrl+Shift+P）を開き、「Spring Boot: Create a new Spring Boot Project」を選択します。
                  </p>
                  <p className="text-gray-700 mb-3">
                    以下の設定でプロジェクトを作成してください：
                  </p>
                  <div className="bg-blue-50 p-4 rounded-lg space-y-2">
                    <p className="text-gray-700"><strong>groupId:</strong> com.example</p>
                    <p className="text-gray-700"><strong>artifactId:</strong> spring-di-exercise</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </Card>

        {/* 【内容2】DI概念と実装 */}
        <Card className="mb-6 border-l-4 border-l-indigo-500 shadow-lg">
          <div className="p-6">
            <button
              onClick={() => toggleSection("concept")}
              className="w-full flex items-center justify-between hover:bg-gray-50 p-2 rounded transition"
            >
              <h2 className="text-2xl font-bold text-gray-900">
                【内容2】DIの基本概念と実装
              </h2>
              {expandedSections.concept ? (
                <ChevronUp className="w-6 h-6" />
              ) : (
                <ChevronDown className="w-6 h-6" />
              )}
            </button>

            {expandedSections.concept && (
              <div className="mt-6 space-y-6">
                {/* （１）DIとは何か */}
                <div>
                  <h3 className="text-xl font-semibold text-indigo-700 mb-3">
                    （１）DIとは何か
                  </h3>
                  <div className="bg-blue-50 border-l-4 border-l-blue-500 p-4 rounded mb-4">
                    <p className="text-gray-800 font-semibold mb-2">
                      Dependency Injection（依存性注入）
                    </p>
                    <p className="text-gray-700">
                      DIは、あるクラスが別のクラスに依存する場合、その依存関係を外部から注入する設計パターンです。これにより、クラス間の結合度を低くし、テストやメンテナンスを容易にします。
                    </p>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-red-50 border-l-4 border-l-red-500 p-4 rounded">
                      <p className="text-gray-800 font-semibold mb-2">
                        ❌ DIなし（強い結合）
                      </p>
                      <CodeBlock
                        code={`class UserService {
  private UserRepository repo;
  
  public UserService() {
    // 直接インスタンス化
    repo = new UserRepository();
  }
}`}
                        language="java"
                        id="without-di"
                      />
                    </div>
                    <div className="bg-green-50 border-l-4 border-l-green-500 p-4 rounded">
                      <p className="text-gray-800 font-semibold mb-2">
                        ✓ DIあり（弱い結合）
                      </p>
                      <CodeBlock
                        code={`class UserService {
  private UserRepository repo;
  
  // 外部から注入
  public UserService(UserRepository repo) {
    this.repo = repo;
  }
}`}
                        language="java"
                        id="with-di"
                      />
                    </div>
                  </div>
                </div>

                {/* （２）インターフェースを実装したクラスを呼び出す */}
                <div>
                  <h3 className="text-xl font-semibold text-indigo-700 mb-3">
                    （２）インターフェースを実装したクラスを呼び出すことで依存性を減らす
                  </h3>
                  <p className="text-gray-700 mb-3">
                    インターフェースに依存することで、実装の詳細に依存しなくなります。これにより、実装を変更しても他のコードに影響を与えません。
                  </p>
                  <CodeBlock
                    code={`// インターフェース定義
public interface UserRepository {
  User findById(Long id);
  void save(User user);
}

// 実装クラス1
public class UserRepositoryImpl implements UserRepository {
  @Override
  public User findById(Long id) {
    // DB処理
    return new User(id, "太郎");
  }
  
  @Override
  public void save(User user) {
    // DB保存処理
  }
}

// 実装クラス2（テスト用）
public class UserRepositoryMock implements UserRepository {
  @Override
  public User findById(Long id) {
    // テスト用のダミーデータ
    return new User(id, "テスト太郎");
  }
  
  @Override
  public void save(User user) {
    // テスト用の処理
  }
}

// サービスはインターフェースに依存
public class UserService {
  private UserRepository repo;
  
  public UserService(UserRepository repo) {
    this.repo = repo;
  }
  
  public User getUser(Long id) {
    return repo.findById(id);
  }
}

// 使用時に実装を選択
UserRepository repo = new UserRepositoryImpl();
UserService service = new UserService(repo);`}
                    language="java"
                    id="interface-di"
                  />
                </div>

                {/* （３）Spring MVCの構成 */}
                <div>
                  <h3 className="text-xl font-semibold text-indigo-700 mb-3">
                    （３）SpringBootの構成（各層の役割）
                  </h3>
                  <p className="text-gray-700 mb-4">
                    Spring MVCは、責務を分離した複数の層で構成されています：
                  </p>
                  <div className="space-y-3">
                    <div className="bg-gradient-to-r from-purple-100 to-purple-50 border-l-4 border-l-purple-500 p-4 rounded">
                      <p className="font-semibold text-gray-800 mb-1">
                        🔹 Form（フォーム）
                      </p>
                      <p className="text-gray-700">
                        画面からの入力値を受け取る入れ物。ユーザーが入力したデータを保持します。
                      </p>
                    </div>
                    <div className="bg-gradient-to-r from-blue-100 to-blue-50 border-l-4 border-l-blue-500 p-4 rounded">
                      <p className="font-semibold text-gray-800 mb-1">
                        🔹 Controller（コントローラー）
                      </p>
                      <p className="text-gray-700">
                        リクエストを受け取り、適切なServiceを呼び出し、画面遷移を制御します。
                      </p>
                    </div>
                    <div className="bg-gradient-to-r from-green-100 to-green-50 border-l-4 border-l-green-500 p-4 rounded">
                      <p className="font-semibold text-gray-800 mb-1">
                        🔹 Service（サービス）
                      </p>
                      <p className="text-gray-700">
                        ビジネスロジック（計算、判定、データ加工など）を実装します。
                      </p>
                    </div>
                    <div className="bg-gradient-to-r from-yellow-100 to-yellow-50 border-l-4 border-l-yellow-500 p-4 rounded">
                      <p className="font-semibold text-gray-800 mb-1">
                        🔹 Repository（リポジトリ）
                      </p>
                      <p className="text-gray-700">
                        データベースアクセス処理を実装します。データの取得・保存・更新・削除を担当。
                      </p>
                    </div>
                    <div className="bg-gradient-to-r from-red-100 to-red-50 border-l-4 border-l-red-500 p-4 rounded">
                      <p className="font-semibold text-gray-800 mb-1">
                        🔹 Bean（ビーン）
                      </p>
                      <p className="text-gray-700">
                        テーブルの1行分のデータを表すオブジェクト。データの入れ物として機能します。
                      </p>
                    </div>
                  </div>
                  <div className="mt-4 p-4 bg-gray-100 rounded">
                    <p className="text-gray-800 font-semibold mb-2">処理の流れ：</p>
                    <p className="text-gray-700">
                      Form（入力） → Controller（制御） → Service（ロジック） → Repository（DB処理） → Bean（データ）
                    </p>
                  </div>
                </div>

                {/* （４）DIコンテナとは */}
                <div>
                  <h3 className="text-xl font-semibold text-indigo-700 mb-3">
                    （４）DIコンテナとは何か
                  </h3>
                  <div className="bg-indigo-50 border-l-4 border-l-indigo-500 p-4 rounded mb-4">
                    <p className="text-gray-800 font-semibold mb-2">
                      DIコンテナ（IoC Container）
                    </p>
                    <p className="text-gray-700">
                      DIコンテナは、オブジェクトの生成と依存関係の注入を自動的に管理するフレームワークの機能です。Springでは、ApplicationContextがDIコンテナの役割を果たします。
                    </p>
                  </div>
                  <div className="bg-blue-50 border-l-4 border-l-blue-500 p-4 rounded">
                    <p className="text-gray-800 font-semibold mb-2">
                      DIコンテナの役割：
                    </p>
                    <ul className="space-y-2 text-gray-700">
                      <li>
                        ✓ Beanの生成と管理（シングルトンパターン）
                      </li>
                      <li>
                        ✓ 依存関係の自動解決と注入
                      </li>
                      <li>
                        ✓ ライフサイクルの管理（初期化、破棄）
                      </li>
                      <li>
                        ✓ 設定ファイルやアノテーションの読み込み
                      </li>
                    </ul>
                  </div>
                </div>

                {/* （５）コンテナコンポーネントスキャン */}
                <div>
                  <h3 className="text-xl font-semibold text-indigo-700 mb-3">
                    （５）コンテナコンポーネントスキャンと@Autowired
                  </h3>
                  <p className="text-gray-700 mb-3">
                    Springのコンテナは、起動時に指定されたパッケージをスキャンして、特定のアノテーションが付いたクラスを自動的に検出し、Beanとして登録します。
                  </p>
                  <div className="space-y-3 mb-4">
                    <div className="bg-purple-50 border-l-4 border-l-purple-500 p-4 rounded">
                      <p className="font-semibold text-gray-800 mb-2">
                        📌 主なアノテーション
                      </p>
                      <ul className="space-y-2 text-gray-700">
                        <li>
                          <strong>@Component</strong> - 汎用のコンポーネント
                        </li>
                        <li>
                          <strong>@Service</strong> - ビジネスロジック層
                        </li>
                        <li>
                          <strong>@Repository</strong> - データアクセス層
                        </li>
                        <li>
                          <strong>@Controller</strong> - リクエスト処理層
                        </li>
                      </ul>
                    </div>
                  </div>
                  <CodeBlock
                    code={`// Serviceクラス - @Serviceアノテーションで自動登録
@Service
public class UserService {
  
  // @Autowiredで依存性を自動注入
  @Autowired
  private UserRepository userRepository;
  
  public User getUser(Long id) {
    return userRepository.findById(id);
  }
}

// Repositoryクラス - @Repositoryアノテーションで自動登録
@Repository
public class UserRepository {
  
  // インメモリストレージ（DBの代わり）
  private Map<Long, User> users = new HashMap<>();
  
  public User findById(Long id) {
    return users.get(id);
  }
  
  public void save(User user) {
    users.put(user.getId(), user);
  }
}

// Controllerクラス - @Controllerアノテーションで自動登録
@Controller
public class UserController {
  
  // @Autowiredで自動注入
  @Autowired
  private UserService userService;
  
  @PostMapping("/submit")
  public String submitForm(@ModelAttribute UserForm form, Model model) {
    User user = userService.getUser(form.getId());
    model.addAttribute("user", user);
    return "result";
  }
}`}
                    language="java"
                    id="component-scan"
                  />
                </div>
              </div>
            )}
          </div>
        </Card>

        {/* 【内容3】実装例 */}
        <Card className="mb-6 border-l-4 border-l-green-500 shadow-lg">
          <div className="p-6">
            <button
              onClick={() => toggleSection("implementation")}
              className="w-full flex items-center justify-between hover:bg-gray-50 p-2 rounded transition"
            >
              <h2 className="text-2xl font-bold text-gray-900">
                【内容3】Form/Controller/Service/Repository/Beanを使用したサンプル
              </h2>
              {expandedSections.implementation ? (
                <ChevronUp className="w-6 h-6" />
              ) : (
                <ChevronDown className="w-6 h-6" />
              )}
            </button>

            {expandedSections.implementation && (
              <div className="mt-6 space-y-6">
                <div>
                  <h3 className="text-xl font-semibold text-green-700 mb-3">
                    ステップ1：pom.xmlを更新
                  </h3>
                  <CodeBlock
                    code={`<?xml version="1.0" encoding="UTF-8"?>
<project xmlns="http://maven.apache.org/POM/4.0.0"
         xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
         xsi:schemaLocation="http://maven.apache.org/POM/4.0.0 
         http://maven.apache.org/xsd/maven-4.0.0.xsd">
    <modelVersion>4.0.0</modelVersion>

    <groupId>com.example</groupId>
    <artifactId>spring-di-exercise</artifactId>
    <version>1.0-SNAPSHOT</version>

    <parent>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-starter-parent</artifactId>
        <version>3.1.0</version>
        <relativePath/>
    </parent>

    <properties>
        <project.build.sourceEncoding>UTF-8</project.build.sourceEncoding>
        <maven.compiler.source>11</maven.compiler.source>
        <maven.compiler.target>11</maven.compiler.target>
    </properties>

    <dependencies>
        <dependency>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-starter-web</artifactId>
        </dependency>

        <dependency>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-starter-thymeleaf</artifactId>
        </dependency>

        <dependency>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-starter-test</artifactId>
            <scope>test</scope>
        </dependency>
    </dependencies>

    <build>
        <plugins>
            <plugin>
                <groupId>org.springframework.boot</groupId>
                <artifactId>spring-boot-maven-plugin</artifactId>
            </plugin>
        </plugins>
    </build>
</project>`}
                    language="xml"
                    id="pom-xml-di"
                  />
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-green-700 mb-3">
                    ステップ2：Bean（データクラス）を作成
                  </h3>
                  <p className="text-gray-700 mb-3">
                    <code className="bg-gray-200 px-2 py-1 rounded">
                      src/main/java/com/example/
                    </code>
                    に
                    <code className="bg-gray-200 px-2 py-1 rounded">
                      User.java
                    </code>
                    を作成：
                  </p>
                  <CodeBlock
                    code={`package com.example;

public class User {
  private Long id;
  private String name;
  private String email;

  public User() {}

  public User(Long id, String name, String email) {
    this.id = id;
    this.name = name;
    this.email = email;
  }

  public Long getId() {
    return id;
  }

  public void setId(Long id) {
    this.id = id;
  }

  public String getName() {
    return name;
  }

  public void setName(String name) {
    this.name = name;
  }

  public String getEmail() {
    return email;
  }

  public void setEmail(String email) {
    this.email = email;
  }

  @Override
  public String toString() {
    return "User{" +
            "id=" + id +
            ", name='" + name + '\'' +
            ", email='" + email + '\'' +
            '}';
  }
}`}
                    language="java"
                    id="user-bean"
                  />
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-green-700 mb-3">
                    ステップ3：Form（入力フォーム）を作成
                  </h3>
                  <p className="text-gray-700 mb-3">
                    <code className="bg-gray-200 px-2 py-1 rounded">
                      UserForm.java
                    </code>
                    を作成：
                  </p>
                  <CodeBlock
                    code={`package com.example;

public class UserForm {
  private Long id;
  private String name;
  private String email;

  public Long getId() {
    return id;
  }

  public void setId(Long id) {
    this.id = id;
  }

  public String getName() {
    return name;
  }

  public void setName(String name) {
    this.name = name;
  }

  public String getEmail() {
    return email;
  }

  public void setEmail(String email) {
    this.email = email;
  }
}`}
                    language="java"
                    id="user-form"
                  />
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-green-700 mb-3">
                    ステップ4：Repository（データアクセス層）を作成
                  </h3>
                  <p className="text-gray-700 mb-3">
                    <code className="bg-gray-200 px-2 py-1 rounded">
                      UserRepository.java
                    </code>
                    を作成。@Repositoryアノテーションで自動登録：
                  </p>
                  <CodeBlock
                    code={`package com.example;

import org.springframework.stereotype.Repository;
import java.util.HashMap;
import java.util.Map;

@Repository
public class UserRepository {
  
  // インメモリストレージ（DBの代わり）
  private Map<Long, User> users = new HashMap<>();

  public UserRepository() {
    // 初期データを設定
    users.put(1L, new User(1L, "太郎", "taro@example.com"));
    users.put(2L, new User(2L, "花子", "hanako@example.com"));
    users.put(3L, new User(3L, "次郎", "jiro@example.com"));
  }

  /**
   * IDでユーザーを検索
   */
  public User findById(Long id) {
    return users.get(id);
  }

  /**
   * ユーザーを保存
   */
  public void save(User user) {
    users.put(user.getId(), user);
  }

  /**
   * すべてのユーザーを取得
   */
  public Map<Long, User> findAll() {
    return users;
  }
}`}
                    language="java"
                    id="user-repository"
                  />
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-green-700 mb-3">
                    ステップ5：Service（ビジネスロジック層）を作成
                  </h3>
                  <p className="text-gray-700 mb-3">
                    <code className="bg-gray-200 px-2 py-1 rounded">
                      UserService.java
                    </code>
                    を作成。@Autowiredで自動注入：
                  </p>
                  <CodeBlock
                    code={`package com.example;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class UserService {
  
  // @Autowiredで自動注入
  @Autowired
  private UserRepository userRepository;

  /**
   * ユーザーを取得
   */
  public User getUser(Long id) {
    User user = userRepository.findById(id);
    if (user == null) {
      throw new RuntimeException("ユーザーが見つかりません：ID=" + id);
    }
    return user;
  }

  /**
   * ユーザーを更新
   */
  public void updateUser(User user) {
    if (user.getId() == null) {
      throw new RuntimeException("ユーザーIDが指定されていません");
    }
    userRepository.save(user);
  }

  /**
   * ユーザーを作成
   */
  public void createUser(String name, String email) {
    // 新しいIDを生成
    Long newId = userRepository.findAll().keySet().stream()
            .max(Long::compare)
            .orElse(0L) + 1;
    
    User user = new User(newId, name, email);
    userRepository.save(user);
  }
}`}
                    language="java"
                    id="user-service"
                  />
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-green-700 mb-3">
                    ステップ6：Controller（リクエスト処理層）を作成
                  </h3>
                  <p className="text-gray-700 mb-3">
                    <code className="bg-gray-200 px-2 py-1 rounded">
                      UserController.java
                    </code>
                    を作成：
                  </p>
                  <CodeBlock
                    code={`package com.example;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.RequestParam;

@Controller
public class UserController {
  
  // @Autowiredでサービスを自動注入
  @Autowired
  private UserService userService;

  /**
   * 入力画面を表示
   */
  @GetMapping("/")
  public String showForm(Model model) {
    model.addAttribute("userForm", new UserForm());
    return "form";
  }

  /**
   * フォーム送信を処理
   */
  @PostMapping("/submit")
  public String submitForm(@ModelAttribute UserForm form, Model model) {
    try {
      // ServiceのgetUserメソッドを呼び出し
      User user = userService.getUser(form.getId());
      model.addAttribute("user", user);
      return "result";
    } catch (RuntimeException e) {
      model.addAttribute("error", e.getMessage());
      return "error";
    }
  }

  /**
   * ユーザー作成画面を表示
   */
  @GetMapping("/create")
  public String showCreateForm(Model model) {
    model.addAttribute("userForm", new UserForm());
    return "create";
  }

  /**
   * ユーザー作成を処理
   */
  @PostMapping("/create")
  public String createUser(@ModelAttribute UserForm form, Model model) {
    try {
      userService.createUser(form.getName(), form.getEmail());
      model.addAttribute("message", "ユーザーを作成しました");
      return "success";
    } catch (RuntimeException e) {
      model.addAttribute("error", e.getMessage());
      return "error";
    }
  }
}`}
                    language="java"
                    id="user-controller"
                  />
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-green-700 mb-3">
                    ステップ7：メインアプリケーションクラスを作成
                  </h3>
                  <p className="text-gray-700 mb-3">
                    <code className="bg-gray-200 px-2 py-1 rounded">
                      Application.java
                    </code>
                    を作成：
                  </p>
                  <CodeBlock
                    code={`package com.example;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class Application {

    public static void main(String[] args) {
        SpringApplication.run(Application.class, args);
    }
}`}
                    language="java"
                    id="application-main"
                  />
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-green-700 mb-3">
                    ステップ8：テンプレートファイルを作成
                  </h3>
                  <p className="text-gray-700 mb-3">
                    <code className="bg-gray-200 px-2 py-1 rounded">
                      src/main/resources/templates/form.html
                    </code>
                    を作成：
                  </p>
                  <CodeBlock
                    code={`<!DOCTYPE html>
<html xmlns:th="http://www.thymeleaf.org">
<head>
    <meta charset="UTF-8">
    <title>ユーザー検索</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            min-height: 100vh;
            display: flex;
            justify-content: center;
            align-items: center;
            margin: 0;
        }
        .container {
            background: white;
            border-radius: 10px;
            box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
            padding: 40px;
            max-width: 500px;
            width: 100%;
        }
        h1 {
            color: #333;
            text-align: center;
            margin-bottom: 30px;
        }
        .form-group {
            margin-bottom: 20px;
        }
        label {
            display: block;
            margin-bottom: 8px;
            color: #555;
            font-weight: 500;
        }
        input[type="number"] {
            width: 100%;
            padding: 12px;
            border: 2px solid #ddd;
            border-radius: 5px;
            font-size: 16px;
            box-sizing: border-box;
        }
        input[type="number"]:focus {
            outline: none;
            border-color: #667eea;
        }
        button {
            width: 100%;
            padding: 12px;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            border: none;
            border-radius: 5px;
            font-size: 16px;
            font-weight: 600;
            cursor: pointer;
        }
        button:hover {
            transform: translateY(-2px);
            box-shadow: 0 5px 15px rgba(102, 126, 234, 0.4);
        }
        .info {
            background: #f0f4ff;
            border-left: 4px solid #667eea;
            padding: 15px;
            margin-top: 20px;
            border-radius: 5px;
            color: #555;
            font-size: 14px;
        }
    </style>
</head>
<body>
    <div class="container">
        <h1>ユーザー検索</h1>
        <form th:action="@{/submit}" method="post">
            <div class="form-group">
                <label for="id">ユーザーID：</label>
                <input type="number" id="id" name="id" required placeholder="1, 2, 3など">
            </div>
            <button type="submit">検索</button>
        </form>
        <div class="info">
            <strong>説明：</strong>ユーザーIDを入力して検索ボタンをクリックすると、そのユーザーの情報が表示されます。
        </div>
    </div>
</body>
</html>`}
                    language="html"
                    id="form-html-di"
                  />
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-green-700 mb-3">
                    ステップ9：結果表示テンプレートを作成
                  </h3>
                  <p className="text-gray-700 mb-3">
                    <code className="bg-gray-200 px-2 py-1 rounded">
                      src/main/resources/templates/result.html
                    </code>
                    を作成：
                  </p>
                  <CodeBlock
                    code={`<!DOCTYPE html>
<html xmlns:th="http://www.thymeleaf.org">
<head>
    <meta charset="UTF-8">
    <title>ユーザー情報</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
            min-height: 100vh;
            display: flex;
            justify-content: center;
            align-items: center;
            margin: 0;
        }
        .container {
            background: white;
            border-radius: 10px;
            box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
            padding: 40px;
            max-width: 500px;
            width: 100%;
        }
        h1 {
            color: #333;
            text-align: center;
            margin-bottom: 30px;
        }
        .user-info {
            background: #fff3cd;
            border: 2px solid #ffc107;
            border-radius: 5px;
            padding: 20px;
            margin-bottom: 20px;
        }
        .info-row {
            display: flex;
            justify-content: space-between;
            padding: 10px 0;
            border-bottom: 1px solid #ffc107;
        }
        .info-row:last-child {
            border-bottom: none;
        }
        .info-label {
            font-weight: 600;
            color: #856404;
        }
        .info-value {
            color: #333;
        }
        button {
            width: 100%;
            padding: 12px;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            border: none;
            border-radius: 5px;
            font-size: 16px;
            font-weight: 600;
            cursor: pointer;
        }
        button:hover {
            transform: translateY(-2px);
            box-shadow: 0 5px 15px rgba(102, 126, 234, 0.4);
        }
    </style>
</head>
<body>
    <div class="container">
        <h1>ユーザー情報</h1>
        <div class="user-info">
            <div class="info-row">
                <span class="info-label">ID：</span>
                <span class="info-value" th:text="${'${user.id}'}">ID</span>
            </div>
            <div class="info-row">
                <span class="info-label">名前：</span>
                <span class="info-value" th:text="${'${user.name}'}">名前</span>
            </div>
            <div class="info-row">
                <span class="info-label">メール：</span>
                <span class="info-value" th:text="${'${user.email}'}">メール</span>
            </div>
        </div>
        <form th:action="@{/}" method="get">
            <button type="submit">戻る</button>
        </form>
    </div>
</body>
</html>`}
                    language="html"
                    id="result-html-di"
                  />
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-green-700 mb-3">
                    ステップ10：エラーテンプレートを作成
                  </h3>
                  <p className="text-gray-700 mb-3">
                    <code className="bg-gray-200 px-2 py-1 rounded">
                      src/main/resources/templates/error.html
                    </code>
                    を作成：
                  </p>
                  <CodeBlock
                    code={`<!DOCTYPE html>
<html xmlns:th="http://www.thymeleaf.org">
<head>
    <meta charset="UTF-8">
    <title>エラー</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
            min-height: 100vh;
            display: flex;
            justify-content: center;
            align-items: center;
            margin: 0;
        }
        .container {
            background: white;
            border-radius: 10px;
            box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
            padding: 40px;
            max-width: 500px;
            width: 100%;
        }
        h1 {
            color: #d32f2f;
            text-align: center;
            margin-bottom: 20px;
        }
        .error-message {
            background: #ffebee;
            border: 2px solid #f44336;
            border-radius: 5px;
            padding: 20px;
            margin-bottom: 20px;
            color: #c62828;
        }
        button {
            width: 100%;
            padding: 12px;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            border: none;
            border-radius: 5px;
            font-size: 16px;
            font-weight: 600;
            cursor: pointer;
        }
    </style>
</head>
<body>
    <div class="container">
        <h1>エラーが発生しました</h1>
        <div class="error-message" th:text="${'${error}'}">
            エラーメッセージ
        </div>
        <form th:action="@{/}" method="get">
            <button type="submit">戻る</button>
        </form>
    </div>
</body>
</html>`}
                    language="html"
                    id="error-html-di"
                  />
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-green-700 mb-3">
                    ステップ11：アプリケーションを実行
                  </h3>
                  <CodeBlock
                    code="mvn clean package\nmvn spring-boot:run"
                    language="bash"
                    id="run-app-di"
                  />
                  <p className="text-gray-700 mt-3">
                    ブラウザで
                    <code className="bg-gray-200 px-2 py-1 rounded">
                      http://localhost:8080/
                    </code>
                    にアクセス
                  </p>
                </div>
              </div>
            )}
          </div>
        </Card>

        {/* 【内容4】Maven Repository参照 */}
        <Card className="mb-6 border-l-4 border-l-orange-500 shadow-lg">
          <div className="p-6">
            <button
              onClick={() => toggleSection("maven")}
              className="w-full flex items-center justify-between hover:bg-gray-50 p-2 rounded transition"
            >
              <h2 className="text-2xl font-bold text-gray-900">
                【内容4】pom.xmlの更新時にMaven Repositoryを参照する手順
              </h2>
              {expandedSections.maven ? (
                <ChevronUp className="w-6 h-6" />
              ) : (
                <ChevronDown className="w-6 h-6" />
              )}
            </button>

            {expandedSections.maven && (
              <div className="mt-6 space-y-4">
                <div>
                  <h3 className="text-xl font-semibold text-orange-700 mb-3">
                    ステップ1：Maven Central Repositoryにアクセス
                  </h3>
                  <p className="text-gray-700 mb-3">
                    以下のURLにアクセスしてください：
                  </p>
                  <CodeBlock
                    code="https://mvnrepository.com/"
                    language="text"
                    id="maven-repo-url"
                  />
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-orange-700 mb-3">
                    ステップ2：ライブラリを検索
                  </h3>
                  <p className="text-gray-700 mb-3">
                    例えば、Thymeleafを追加したい場合：
                  </p>
                  <ol className="list-decimal list-inside space-y-2 text-gray-700 mb-3">
                    <li>検索ボックスに「thymeleaf」と入力</li>
                    <li>
                      検索結果から「org.springframework.boot » spring-boot-starter-thymeleaf」を選択
                    </li>
                    <li>最新バージョンをクリック</li>
                  </ol>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-orange-700 mb-3">
                    ステップ3：Maven形式でコピー
                  </h3>
                  <p className="text-gray-700 mb-3">
                    ページに表示されたdependencyタグをコピー：
                  </p>
                  <CodeBlock
                    code={`<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-thymeleaf</artifactId>
    <version>3.1.0</version>
</dependency>`}
                    language="xml"
                    id="maven-dependency"
                  />
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-orange-700 mb-3">
                    ステップ4：pom.xmlに追加
                  </h3>
                  <p className="text-gray-700 mb-3">
                    pom.xmlの<code className="bg-gray-200 px-2 py-1 rounded">
                      dependencies
                    </code>
                    セクション内にペースト：
                  </p>
                  <CodeBlock
                    code={`<dependencies>
    <!-- 既存の依存関係 -->
    <dependency>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-starter-web</artifactId>
    </dependency>

    <!-- ここに新しい依存関係を追加 -->
    <dependency>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-starter-thymeleaf</artifactId>
        <version>3.1.0</version>
    </dependency>
</dependencies>`}
                    language="xml"
                    id="pom-add-dependency"
                  />
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-orange-700 mb-3">
                    ステップ5：ビルドして依存関係をダウンロード
                  </h3>
                  <CodeBlock
                    code="mvn clean install"
                    language="bash"
                    id="maven-install"
                  />
                  <p className="text-gray-700 mt-3">
                    このコマンドで、Maven
                    Repositoryから自動的にライブラリがダウンロードされます。
                  </p>
                </div>

                <div className="bg-orange-100 border-l-4 border-l-orange-500 p-4 rounded">
                  <p className="text-gray-800 font-semibold mb-2">
                    💡 Maven Repositoryの便利な機能
                  </p>
                  <ul className="space-y-2 text-gray-700">
                    <li>
                      ✓ 最新バージョンの確認が可能
                    </li>
                    <li>
                      ✓ 依存関係の確認（どのライブラリに依存しているか）
                    </li>
                    <li>
                      ✓ 複数のバージョンから選択可能
                    </li>
                    <li>
                      ✓ Gradle、SBT、Leiningen形式でも取得可能
                    </li>
                  </ul>
                </div>
              </div>
            )}
          </div>
        </Card>

        {/* まとめ */}
        <Card className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white shadow-lg mb-8">
          <div className="p-6">
            <h3 className="text-2xl font-bold mb-4">まとめ</h3>
            <ul className="space-y-2">
              <li className="flex items-start">
                <span className="mr-3">✓</span>
                <span>
                  DIは依存性を外部から注入することで、結合度を低くする設計パターン
                </span>
              </li>
              <li className="flex items-start">
                <span className="mr-3">✓</span>
                <span>
                  インターフェースに依存することで、実装の詳細に依存しない
                </span>
              </li>
              <li className="flex items-start">
                <span className="mr-3">✓</span>
                <span>
                  Spring MVCは、Form/Controller/Service/Repository/Beanで責務を分離
                </span>
              </li>
              <li className="flex items-start">
                <span className="mr-3">✓</span>
                <span>
                  DIコンテナがBeanの生成と依存関係の注入を自動管理
                </span>
              </li>
              <li className="flex items-start">
                <span className="mr-3">✓</span>
                <span>
                  @Component、@Service、@Repositoryで自動スキャン・登録
                </span>
              </li>
              <li className="flex items-start">
                <span className="mr-3">✓</span>
                <span>
                  @Autowiredで依存性を自動注入
                </span>
              </li>
              <li className="flex items-start">
                <span className="mr-3">✓</span>
                <span>
                  Maven Repositoryから依存関係を検索・追加
                </span>
              </li>
            </ul>
          </div>
        </Card>

        {/* 戻るボタン */}
        <div className="mt-8">
          <Button
            onClick={() => setLocation("/learning/2")}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            学習ページに戻る
          </Button>
        </div>
      </div>
    </div>
  );
}