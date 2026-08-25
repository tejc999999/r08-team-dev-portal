import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowLeft, ChevronDown, ChevronUp, Copy, Check } from "lucide-react";
import { useLocation } from "wouter";
import { useState } from "react";

export default function ThymeleafExercise() {
  const [, setLocation] = useLocation();
  const [expandedSections, setExpandedSections] = useState<{
    [key: string]: boolean;
  }>({
    concept: true,
    implementation: true,
    thymeleaf: true,
    preview: true,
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
    <div className="min-h-screen bg-gradient-to-br from-teal-50 to-cyan-100 py-12 px-4">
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
            Thymeleaf演習
          </h1>
          <p className="text-lg text-gray-600">
            テンプレートエンジンの基本から登録・一覧表示機能まで
          </p>
        </div>

        {/* 【内容1】プロジェクト作成 */}
        <Card className="mb-6 border-l-4 border-l-teal-500 shadow-lg">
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
                  <h3 className="text-xl font-semibold text-teal-700 mb-3">
                    ステップ1：VSCodeでSpringBootのプロジェクトを新規に作成
                  </h3>
                  <p className="text-gray-700 mb-3">
                    VSCodeのコマンドパレット（Ctrl+Shift+P）を開き、「Spring Boot: Create a new Spring Boot Project」を選択します。
                  </p>
                  <p className="text-gray-700 mb-3">
                    以下の設定でプロジェクトを作成してください：
                  </p>
                  <div className="bg-teal-50 p-4 rounded-lg space-y-2">
                    <p className="text-gray-700"><strong>groupId:</strong> com.example</p>
                    <p className="text-gray-700"><strong>artifactId:</strong> spring-thymeleaf-exercise</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </Card>

        {/* 【内容2】Thymeleaf基本概念と実装 */}
        <Card className="mb-6 border-l-4 border-l-cyan-500 shadow-lg">
          <div className="p-6">
            <button
              onClick={() => toggleSection("concept")}
              className="w-full flex items-center justify-between hover:bg-gray-50 p-2 rounded transition"
            >
              <h2 className="text-2xl font-bold text-gray-900">
                【内容2】テンプレートエンジンとThymeleaf
              </h2>
              {expandedSections.concept ? (
                <ChevronUp className="w-6 h-6" />
              ) : (
                <ChevronDown className="w-6 h-6" />
              )}
            </button>

            {expandedSections.concept && (
              <div className="mt-6 space-y-6">
                {/* （１）テンプレートエンジンとThymeleaf */}
                <div>
                  <h3 className="text-xl font-semibold text-cyan-700 mb-3">
                    （１）テンプレートエンジンとThymeleafの説明
                  </h3>
                  <div className="bg-teal-50 border-l-4 border-l-teal-500 p-4 rounded mb-4">
                    <p className="text-gray-800 font-semibold mb-2">
                      テンプレートエンジンとは
                    </p>
                    <p className="text-gray-700">
                      テンプレートエンジンは、HTMLテンプレートにサーバーサイドのデータを埋め込み、動的なHTML文書を生成するツールです。静的なHTMLに変数や制御構文を追加することで、データベースの値やロジックの結果を画面に表示できます。
                    </p>
                  </div>

                  <div className="bg-cyan-50 border-l-4 border-l-cyan-500 p-4 rounded mb-4">
                    <p className="text-gray-800 font-semibold mb-2">
                      Thymeleafの特徴
                    </p>
                    <ul className="space-y-2 text-gray-700">
                      <li>
                        ✓ <strong>自然なテンプレート構文：</strong>
                        HTMLの属性として記述できるため、HTMLエディタで正しく表示される
                      </li>
                      <li>
                        ✓ <strong>Spring統合：</strong>
                        Spring MVCと完全に統合され、@Controllerと連携しやすい
                      </li>
                      <li>
                        ✓ <strong>多機能：</strong>
                        変数表示、ループ、条件分岐、フォーム処理など豊富な機能
                      </li>
                      <li>
                        ✓ <strong>プレビュー対応：</strong>
                        HTMLエディタでプレビューできるため、デザインの確認が容易
                      </li>
                    </ul>
                  </div>

                  <div className="bg-blue-50 border-l-4 border-l-blue-500 p-4 rounded">
                    <p className="text-gray-800 font-semibold mb-2">
                      テンプレートエンジンの例
                    </p>
                    <ul className="space-y-1 text-gray-700">
                      <li>
                        • Thymeleaf（Java、Spring推奨）
                      </li>
                      <li>
                        • JSP（Java、従来的）
                      </li>
                      <li>
                        • Freemarker（Java）
                      </li>
                      <li>
                        • Velocity（Java）
                      </li>
                      <li>
                        • Handlebars（JavaScript）
                      </li>
                      <li>
                        • EJS（JavaScript）
                      </li>
                    </ul>
                  </div>
                </div>

                {/* （２）pom.xmlの更新 */}
                <div>
                  <h3 className="text-xl font-semibold text-cyan-700 mb-3">
                    （２）pom.xmlのdependenciesにThymeleafを追加
                  </h3>
                  <p className="text-gray-700 mb-3">
                    pom.xmlを以下の内容に更新してください：
                  </p>
                  <CodeBlock
                    code={`<?xml version="1.0" encoding="UTF-8"?>
<project xmlns="http://maven.apache.org/POM/4.0.0"
         xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
         xsi:schemaLocation="http://maven.apache.org/POM/4.0.0 
         http://maven.apache.org/xsd/maven-4.0.0.xsd">
    <modelVersion>4.0.0</modelVersion>

    <groupId>com.example</groupId>
    <artifactId>spring-thymeleaf-exercise</artifactId>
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
        <!-- Spring Boot Web Starter -->
        <dependency>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-starter-web</artifactId>
        </dependency>

        <!-- Thymeleaf Template Engine -->
        <dependency>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-starter-thymeleaf</artifactId>
        </dependency>

        <!-- Spring Boot Test -->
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
                    id="pom-xml-thymeleaf"
                  />
                </div>
              </div>
            )}
          </div>
        </Card>

        {/* 【内容3】登録・一覧表示アプリケーション実装 */}
        <Card className="mb-6 border-l-4 border-l-green-500 shadow-lg">
          <div className="p-6">
            <button
              onClick={() => toggleSection("implementation")}
              className="w-full flex items-center justify-between hover:bg-gray-50 p-2 rounded transition"
            >
              <h2 className="text-2xl font-bold text-gray-900">
                【内容3】登録・一覧表示アプリケーション実装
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
                    ステップ1：Beanクラスを作成
                  </h3>
                  <p className="text-gray-700 mb-3">
                    <code className="bg-gray-200 px-2 py-1 rounded">
                      src/main/java/com/example/User.java
                    </code>
                    を作成：
                  </p>
                  <CodeBlock
                    code={`package com.example;

public class User {
  private Long id;
  private String name;
  private String email;
  private String department;

  public User() {}

  public User(Long id, String name, String email, String department) {
    this.id = id;
    this.name = name;
    this.email = email;
    this.department = department;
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

  public String getDepartment() {
    return department;
  }

  public void setDepartment(String department) {
    this.department = department;
  }
}`}
                    language="java"
                    id="user-bean-thymeleaf"
                  />
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-green-700 mb-3">
                    ステップ2：Formクラスを作成
                  </h3>
                  <p className="text-gray-700 mb-3">
                    <code className="bg-gray-200 px-2 py-1 rounded">
                      src/main/java/com/example/UserForm.java
                    </code>
                    を作成：
                  </p>
                  <CodeBlock
                    code={`package com.example;

public class UserForm {
  private String name;
  private String email;
  private String department;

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

  public String getDepartment() {
    return department;
  }

  public void setDepartment(String department) {
    this.department = department;
  }
}`}
                    language="java"
                    id="user-form-thymeleaf"
                  />
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-green-700 mb-3">
                    ステップ3：Serviceクラスを作成
                  </h3>
                  <p className="text-gray-700 mb-3">
                    <code className="bg-gray-200 px-2 py-1 rounded">
                      src/main/java/com/example/UserService.java
                    </code>
                    を作成：
                  </p>
                  <CodeBlock
                    code={`package com.example;

import org.springframework.stereotype.Service;
import java.util.ArrayList;
import java.util.List;

@Service
public class UserService {
  
  // インメモリストレージ
  private List<User> users = new ArrayList<>();
  private Long nextId = 1L;

  public UserService() {
    // 初期データ
    users.add(new User(nextId++, "\u6771\u5317 \u592a\u90ce", "taro@example.com", "\u7b2c1\u90e8\u9580"));
    users.add(new User(nextId++, "\u6771\u5317 \u82b1\u5b50", "hanako@example.com", "\u7b2c2\u90e8\u9580"));
  }

  /**
   * \u3059\u3079\u3066\u306e\u30e6\u30fc\u30b6\u30fc\u3092\u53d6\u5f97
   */
  public List<User> getAllUsers() {
    return users;
  }

  /**
   * \u65b0\u3057\u3044\u30e6\u30fc\u30b6\u30fc\u3092\u8ffd\u52a0
   */
  public void addUser(UserForm form) {
    if (form.getName() == null || form.getName().isEmpty()) {
      throw new RuntimeException("\u540d\u524d\u3092\u5165\u529b\u3057\u3066\u304f\u3060\u3055\u3044");
    }
    User user = new User(nextId++, form.getName(), form.getEmail(), form.getDepartment());
    users.add(user);
  }

  /**
   * \u30e6\u30fc\u30b6\u30fc\u3092\u524a\u9664
   */
  public void deleteUser(Long id) {
    users.removeIf(user -> user.getId().equals(id));
  }
}`}
                    language="java"
                    id="user-service-thymeleaf"
                  />
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-green-700 mb-3">
                    ステップ4：Controllerクラスを作成
                  </h3>
                  <p className="text-gray-700 mb-3">
                    <code className="bg-gray-200 px-2 py-1 rounded">
                      src/main/java/com/example/UserController.java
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
import org.springframework.web.bind.annotation.PathVariable;

@Controller
public class UserController {
  
  @Autowired
  private UserService userService;

  /**
   * \u30e1\u30a4\u30f3\u753b\u9762\uff08\u767b\u9332\u30d5\u30a9\u30fc\u30e0\u3068\u4e00\u89a7\u8868\u793a\uff09
   */
  @GetMapping("/")
  public String showUsers(Model model) {
    model.addAttribute("userForm", new UserForm());
    model.addAttribute("users", userService.getAllUsers());
    return "users";
  }

  /**
   * \u30e6\u30fc\u30b6\u30fc\u767b\u9332\u51e6\u7406
   */
  @PostMapping("/add")
  public String addUser(@ModelAttribute UserForm form, Model model) {
    try {
      userService.addUser(form);
    } catch (RuntimeException e) {
      model.addAttribute("error", e.getMessage());
    }
    model.addAttribute("userForm", new UserForm());
    model.addAttribute("users", userService.getAllUsers());
    return "users";
  }

  /**
   * \u30e6\u30fc\u30b6\u30fc\u524a\u9664\u51e6\u7406
   */
  @GetMapping("/delete/{id}")
  public String deleteUser(@PathVariable Long id) {
    userService.deleteUser(id);
    return "redirect:/";
  }
}`}
                    language="java"
                    id="user-controller-thymeleaf"
                  />
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-green-700 mb-3">
                    ステップ5：メインアプリケーションクラスを作成
                  </h3>
                  <p className="text-gray-700 mb-3">
                    <code className="bg-gray-200 px-2 py-1 rounded">
                      src/main/java/com/example/Application.java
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
                    id="application-main-thymeleaf"
                  />
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-green-700 mb-3">
                    ステップ6：Thymeleafテンプレートを作成
                  </h3>
                  <p className="text-gray-700 mb-3">
                    <code className="bg-gray-200 px-2 py-1 rounded">
                      src/main/resources/templates/users.html
                    </code>
                    を作成（登録フォームと一覧表示を同一画面に実装）：
                  </p>
                  <CodeBlock
                    code={`<!DOCTYPE html>
<html xmlns:th="http://www.thymeleaf.org">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>\u30e6\u30fc\u30b6\u30fc\u7ba1\u7406</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            min-height: 100vh;
            padding: 20px;
        }
        .container {
            max-width: 1000px;
            margin: 0 auto;
            background: white;
            border-radius: 10px;
            box-shadow: 0 10px 40px rgba(0, 0, 0, 0.2);
            overflow: hidden;
        }
        .header {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            padding: 30px;
            text-align: center;
        }
        .header h1 {
            font-size: 32px;
            margin-bottom: 10px;
        }
        .content {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 30px;
            padding: 30px;
        }
        .form-section h2,
        .list-section h2 {
            font-size: 20px;
            color: #333;
            margin-bottom: 20px;
            border-bottom: 2px solid #667eea;
            padding-bottom: 10px;
        }
        .form-group {
            margin-bottom: 15px;
        }
        label {
            display: block;
            margin-bottom: 5px;
            color: #555;
            font-weight: 500;
        }
        input[type="text"],
        input[type="email"],
        input[type="text"] {
            width: 100%;
            padding: 10px;
            border: 1px solid #ddd;
            border-radius: 5px;
            font-size: 14px;
        }
        input[type="text"]:focus,
        input[type="email"]:focus {
            outline: none;
            border-color: #667eea;
            box-shadow: 0 0 5px rgba(102, 126, 234, 0.3);
        }
        button {
            width: 100%;
            padding: 10px;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            border: none;
            border-radius: 5px;
            font-size: 16px;
            font-weight: 600;
            cursor: pointer;
            transition: transform 0.2s;
        }
        button:hover {
            transform: translateY(-2px);
        }
        .error {
            background: #ffebee;
            color: #c62828;
            padding: 10px;
            border-radius: 5px;
            margin-bottom: 15px;
        }
        table {
            width: 100%;
            border-collapse: collapse;
        }
        th {
            background: #f5f5f5;
            padding: 12px;
            text-align: left;
            font-weight: 600;
            color: #333;
            border-bottom: 2px solid #ddd;
        }
        td {
            padding: 12px;
            border-bottom: 1px solid #ddd;
        }
        tr:hover {
            background: #f9f9f9;
        }
        .delete-btn {
            background: #f44336;
            padding: 5px 10px;
            font-size: 12px;
            width: auto;
        }
        .delete-btn:hover {
            background: #d32f2f;
        }
        .empty-message {
            text-align: center;
            color: #999;
            padding: 20px;
        }
        @media (max-width: 768px) {
            .content {
                grid-template-columns: 1fr;
            }
        }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h1>\u30e6\u30fc\u30b6\u30fc\u7ba1\u7406\u30b7\u30b9\u30c6\u30e0</h1>
            <p>Thymeleaf\u3092\u4f7f\u7528\u3057\u305f\u767b\u9332\u30fb\u4e00\u89a7\u8868\u793a</p>
        </div>

        <div class="content">
            <!-- \u767b\u9332\u30d5\u30a9\u30fc\u30e0 -->
            <div class="form-section">
                <h2>\u65b0\u898f\u30e6\u30fc\u30b6\u30fc\u767b\u9332</h2>
                
                <div th:if="${'${error}'}" className="error" th:text="${'${error}'}" >
                    \u30a8\u30e9\u30fc\u30e1\u30c3\u30bb\u30fc\u30b8
                </div>

                <form th:action="@{/add}" method="post">
                    <div class="form-group">
                        <label for="name">\u540d\u524d\uff1a</label>
                                         <input type="text" id="name" name="name" th:value="${'${userForm.name}'}" required placeholder="東北 太郎">
                    </div>

                    <div className="form-group">
                        <label htmlFor="email">メール：</label>
                        <input type="email" id="email" name="email" th:value="${'${userForm.email}'}" placeholder="taro@example.com">
                    </div>

                    <div className="form-group">
                        <label htmlFor="department">部門：</label>
                        <input type="text" id="department" name="department" th:value="${'${userForm.department}'}" placeholder="第1部門">
                    </div>

                    <button type="submit">\u767b\u9332</button>
                </form>
            </div>

            <!-- \u4e00\u89a7\u8868\u793a -->
            <div class="list-section">
                <h2>\u767b\u9332\u6e08\u307f\u30e6\u30fc\u30b6\u30fc\u4e00\u89a7</h2>

                <div th:if="${'${users.isEmpty()}'}" className="empty-message">
                    登録されたユーザーがいません
                </div>

                <table th:unless="${'${users.isEmpty()}'}">
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>名前</th>
                            <th>メール</th>
                            <th>部門</th>
                            <th>操作</th>
                        </tr>
                    </thead>
                    <tbody>
                        {/* th:eachを使用してループ処理 */}
                        <tr th:each="user : ${'${users}'}">
                                   <td th:text="${'${user.id}'}">1</td>
                            <td th:text="${'${user.name}'}">東北 太郎</td>
                            <td th:text="${'${user.email}'}">taro@example.com</td>
                            <td th:text="${'${user.department}'}">第1部門</td>
                            <td>
                                <a th:href="@{/delete/{id}(id=${'${user.id}'})}">
                                    <button type="button" className="delete-btn">削除</button>ss="delete-btn\">\u524a\u9664</button>
                                </a>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    </div>
</body>
</html>`}
                    language="html"
                    id="users-html-thymeleaf"
                  />
                </div>
              </div>
            )}
          </div>
        </Card>

        {/* 【内容4】Thymeleaf属性の詳細説明 */}
        <Card className="mb-6 border-l-4 border-l-purple-500 shadow-lg">
          <div className="p-6">
            <button
              onClick={() => toggleSection("thymeleaf")}
              className="w-full flex items-center justify-between hover:bg-gray-50 p-2 rounded transition"
            >
              <h2 className="text-2xl font-bold text-gray-900">
                【内容4】Thymeleaf属性（th:*）の詳細説明
              </h2>
              {expandedSections.thymeleaf ? (
                <ChevronUp className="w-6 h-6" />
              ) : (
                <ChevronDown className="w-6 h-6" />
              )}
            </button>

            {expandedSections.thymeleaf && (
              <div className="mt-6 space-y-6">
                <div className="bg-purple-50 border-l-4 border-l-purple-500 p-4 rounded">
                  <p className="text-gray-800 font-semibold mb-3">
                    Thymeleafの「th」属性について
                  </p>
                  <p className="text-gray-700 mb-3">
                    Thymeleafでは、HTMLタグに<code className="bg-gray-200 px-2 py-1 rounded">
                      th:
                    </code>
                    という接頭辞を付けた属性を使用します。これらの属性は、サーバーサイドで処理され、最終的なHTMLには含まれません。
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="bg-blue-50 border-l-4 border-l-blue-500 p-4 rounded">
                    <p className="font-semibold text-gray-800 mb-2">
                      1. th:text - テキスト置換
                    </p>
                    <p className="text-gray-700 mb-2">
                      タグのテキスト内容をサーバーサイドの値に置き換えます。
                    </p>
                    <CodeBlock
                      code={`<!-- Controllerから渡されたuser.nameを表示 -->
<td th:text="user.name">東北 太郎</td>

<!-- 出力結果 -->
<td>東北 太郎</td>`}
                      language="html"
                      id="th-text"
                    />
                    <p className="text-gray-700 mt-2">
                      <strong>\u30e1\u30ea\u30c3\u30c8:</strong>
                      HTMLエディタでプレビューする際、「\u6771\u5317 \u592a\u90ce」というサンプルテキストが表示されるため、デザインの確認が容易です。
                    </p>
                  </div>

                  <div className="bg-green-50 border-l-4 border-l-green-500 p-4 rounded">
                    <p className="font-semibold text-gray-800 mb-2">
                      2. th:each - ループ処理
                    </p>
                    <p className="text-gray-700 mb-2">
                      リスト内のすべての要素に対してループを実行します。
                    </p>
                    <CodeBlock
                      code={`<!-- usersリストの各要素をuserという変数で処理 -->
<tr th:each="user : users">
    <td th:text="user.id">1</td>
    <td th:text="user.name">太郎</td>
</tr>

<!-- 複数のuser要素に対して同じ処理が繰り返される -->
<tr><td>1</td><td>太郎</td></tr>
<tr><td>2</td><td>花子</td></tr>`}
                      language="html"
                      id="th-each"
                    />
                    <p className="text-gray-700 mt-2">
                      <strong>構文:</strong>
                      <code className="bg-gray-200 px-2 py-1 rounded">
                        th:each="変数 : リスト"
                      </code>
                    </p>
                  </div>

                  <div className="bg-yellow-50 border-l-4 border-l-yellow-500 p-4 rounded">
                    <p className="font-semibold text-gray-800 mb-2">
                      3. th:if / th:unless - 条件分岐
                    </p>
                    <p className="text-gray-700 mb-2">
                      条件に基づいて要素を表示・非表示にします。
                    </p>
                    <CodeBlock
                      code={`<!-- usersが空の場合のみ表示 -->
<div th:if="users.isEmpty()">
    登録されたユーザーがいません
</div>

<!-- usersが空でない場合のみ表示 -->
<table th:unless="users.isEmpty()">
    <!-- テーブル内容 -->
</table>`}
                      language="html"
                      id="th-if"
                    />
                  </div>

                  <div className="bg-red-50 border-l-4 border-l-red-500 p-4 rounded">
                    <p className="font-semibold text-gray-800 mb-2">
                      4. th:value - フォーム値の設定
                    </p>
                    <p className="text-gray-700 mb-2">
                      フォーム要素の値をサーバーサイドの値で設定します。
                    </p>
                    <CodeBlock
                      code={`<!-- userForm.nameの値をinputに設定 -->
<input type="text" name="name" th:value="userForm.name" placeholder="東北 太郎">`}
                      language="html"
                      id="th-value"
                    />
                  </div>

                  <div className="bg-indigo-50 border-l-4 border-l-indigo-500 p-4 rounded">
                    <p className="font-semibold text-gray-800 mb-2">
                      5. th:action - フォーム送信先
                    </p>
                    <p className="text-gray-700 mb-2">
                      フォームの送信先URLを動的に設定します。
                    </p>
                    <CodeBlock
                      code={`<!-- /addエンドポイントにPOST送信 -->
<form th:action="@{/add}" method="post">
    <!-- フォーム要素 -->
</form>`}
                      language="html"
                      id="th-action"
                    />
                  </div>

                  <div className="bg-cyan-50 border-l-4 border-l-cyan-500 p-4 rounded">
                    <p className="font-semibold text-gray-800 mb-2">
                      6. th:href - リンク生成
                    </p>
                    <p className="text-gray-700 mb-2">
                      URLを動的に生成してリンクを作成します。
                    </p>
                    <CodeBlock
                      code={`<!-- user.idを使用して削除URLを生成 -->
<a th:href="@{/delete/{id}(id=user.id)}">
    <button type="button">削除</button>
</a>

<!-- 生成されるURL: /delete/1 -->
<a href="/delete/1">
    <button type="button">削除</button>
</a>`}
                      language="html"
                      id="th-href"
                    />
                  </div>
                </div>

                <div className="bg-purple-100 border-l-4 border-l-purple-500 p-4 rounded">
                  <p className="text-gray-800 font-semibold mb-2">
                    💡 主なThymeleaf属性一覧
                  </p>
                  <div className="grid grid-cols-2 gap-2 text-gray-700 text-sm">
                    <div>
                      <strong>th:text</strong> - テキスト置換
                    </div>
                    <div>
                      <strong>th:utext</strong> - HTML置換
                    </div>
                    <div>
                      <strong>th:each</strong> - ループ
                    </div>
                    <div>
                      <strong>th:if</strong> - 条件表示
                    </div>
                    <div>
                      <strong>th:unless</strong> - 条件非表示
                    </div>
                    <div>
                      <strong>th:switch</strong> - 分岐
                    </div>
                    <div>
                      <strong>th:value</strong> - 値設定
                    </div>
                    <div>
                      <strong>th:action</strong> - フォーム送信先
                    </div>
                    <div>
                      <strong>th:href</strong> - リンク生成
                    </div>
                    <div>
                      <strong>th:src</strong> - 画像パス
                    </div>
                    <div>
                      <strong>th:class</strong> - CSS クラス
                    </div>
                    <div>
                      <strong>th:style</strong> - インラインスタイル
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </Card>

        {/* 【内容5】VSCode Live Preview */}
        <Card className="mb-6 border-l-4 border-l-orange-500 shadow-lg">
          <div className="p-6">
            <button
              onClick={() => toggleSection("preview")}
              className="w-full flex items-center justify-between hover:bg-gray-50 p-2 rounded transition"
            >
              <h2 className="text-2xl font-bold text-gray-900">
                【内容5】VSCode Live Previewを使用したプレビュー
              </h2>
              {expandedSections.preview ? (
                <ChevronUp className="w-6 h-6" />
              ) : (
                <ChevronDown className="w-6 h-6" />
              )}
            </button>

            {expandedSections.preview && (
              <div className="mt-6 space-y-6">
                <div className="bg-yellow-50 border-l-4 border-l-yellow-500 p-4 rounded mb-4">
                  <p className="text-gray-800 font-semibold mb-2">
                    ⚠️ 注意
                  </p>
                  <p className="text-gray-700">
                    VSCodeのExtensionから、「Live Preview(Microsoft製)」を入れておく
                  </p>
                </div>
                
                <div>
                  <h3 className="text-xl font-semibold text-orange-700 mb-3">
                    Live Previewのメリット
                  </h3>
                  <div className="space-y-3">
                    <div className="bg-orange-50 border-l-4 border-l-orange-500 p-4 rounded">
                      <p className="font-semibold text-gray-800 mb-2">
                        ✓ デザインの事前確認
                      </p>
                      <p className="text-gray-700">
                        Thymeleafテンプレートには、サンプルデータが記述されています。Live
                        Previewを使用することで、実際のデータが表示される前にデザインを確認できます。
                      </p>
                    </div>

                    <div className="bg-orange-50 border-l-4 border-l-orange-500 p-4 rounded">
                      <p className="font-semibold text-gray-800 mb-2">
                        ✓ リアルタイム編集
                      </p>
                      <p className="text-gray-700">
                        HTMLファイルを編集すると、プレビュー画面がリアルタイムで更新されます。
                      </p>
                    </div>

                    <div className="bg-orange-50 border-l-4 border-l-orange-500 p-4 rounded">
                      <p className="font-semibold text-gray-800 mb-2">
                        ✓ 開発効率の向上
                      </p>
                      <p className="text-gray-700">
                        ブラウザを開く必要がなく、VSCode内でプレビューできるため、開発効率が向上します。
                      </p>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-orange-700 mb-3">
                    Live Previewの使用方法
                  </h3>
                  <ol className="space-y-3 text-gray-700">
                    <li className="flex items-start">
                      <span className="font-bold mr-3 text-orange-600">1.</span>
                      <span>
                        VSCodeで<code className="bg-gray-200 px-2 py-1 rounded">
                          users.html
                        </code>
                        ファイルを開く
                      </span>
                    </li>
                    <li className="flex items-start">
                      <span className="font-bold mr-3 text-orange-600">2.</span>
                      <span>
                        コマンドパレット（Ctrl+Shift+P）を開く
                      </span>
                    </li>
                    <li className="flex items-start">
                      <span className="font-bold mr-3 text-orange-600">3.</span>
                      <span>
                        「Live Preview: Show Preview」と入力して実行
                      </span>
                    </li>
                    <li className="flex items-start">
                      <span className="font-bold mr-3 text-orange-600">4.</span>
                      <span>
                        VSCode内にプレビューパネルが表示される
                      </span>
                    </li>
                  </ol>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-orange-700 mb-3">
                    サンプルデータの活用例
                  </h3>
                  <p className="text-gray-700 mb-3">
                    Thymeleafテンプレートには、プレビュー用のサンプルデータが記述されています：
                  </p>
                  <CodeBlock
                    code={`<!-- HTMLコード -->
<td th:text="user.name">東北 太郎</td>

<!-- Live Preview\u3067\u8868\u793a\u3055\u308c\u308b\u5185\u5bb9 -->
<td>\u6771\u5317 \u592a\u90ce</td>

<!-- \u5b9f\u9645\u306e\u30a2\u30d7\u30ea\u5b9f\u884c\u6642\u306b\u8868\u793a\u3055\u308c\u308b\u5185\u5bb9 -->
<td>\u767b\u9332\u3055\u308c\u305f\u30e6\u30fc\u30b6\u30fc\u540d</td>`}
                    language="html"
                    id="preview-example"
                  />
                  <p className="text-gray-700 mt-3">
                    <strong>メリット:</strong>
                    デザイナーはプレビューでサンプルデータを確認しながら、CSSやレイアウトを調整できます。開発者がデータベースを準備する前に、UIの完成度を高められます。
                  </p>
                </div>

                <div className="bg-orange-100 border-l-4 border-l-orange-500 p-4 rounded">
                  <p className="text-gray-800 font-semibold mb-2">
                    💡 Live Preview拡張機能のインストール
                  </p>
                  <p className="text-gray-700 mb-2">
                    VSCodeの拡張機能マーケットプレイスで「Live Preview」を検索してインストール：
                  </p>
                  <CodeBlock
                    code="1. VSCodeを開く\n2. 拡張機能アイコンをクリック\n3. Live Previewを検索\n4. Installをクリック"
                    language="text"
                    id="live-preview-install"
                  />
                </div>
              </div>
            )}
          </div>
        </Card>

        {/* 実行手順 */}
        <Card className="bg-gradient-to-r from-teal-500 to-cyan-600 text-white shadow-lg mb-8">
          <div className="p-6">
            <h3 className="text-2xl font-bold mb-4">アプリケーション実行手順</h3>
            <ol className="space-y-3">
              <li className="flex items-start">
                <span className="mr-3 font-bold">1.</span>
                <span>
                  ビルド：
                  <code className="bg-black/20 px-2 py-1 rounded ml-2">
                    mvn clean package
                  </code>
                </span>
              </li>
              <li className="flex items-start">
                <span className="mr-3 font-bold">2.</span>
                <span>
                  実行：
                  <code className="bg-black/20 px-2 py-1 rounded ml-2">
                    mvn spring-boot:run
                  </code>
                </span>
              </li>
              <li className="flex items-start">
                <span className="mr-3 font-bold">3.</span>
                <span>
                  ブラウザで
                  <code className="bg-black/20 px-2 py-1 rounded ml-2">
                    http://localhost:8080/
                  </code>
                  にアクセス
                </span>
              </li>
              <li className="flex items-start">
                <span className="mr-3 font-bold">4.</span>
                <span>
                  フォームにユーザー情報を入力して登録ボタンをクリック
                </span>
              </li>
              <li className="flex items-start">
                <span className="mr-3 font-bold">5.</span>
                <span>
                  一覧表示にユーザーが追加されることを確認
                </span>
              </li>
            </ol>
          </div>
        </Card>

        {/* まとめ */}
        <Card className="bg-gradient-to-r from-cyan-500 to-teal-600 text-white shadow-lg mb-8">
          <div className="p-6">
            <h3 className="text-2xl font-bold mb-4">まとめ</h3>
            <ul className="space-y-2">
              <li className="flex items-start">
                <span className="mr-3">✓</span>
                <span>
                  テンプレートエンジンはHTMLにサーバーサイドのデータを埋め込む
                </span>
              </li>
              <li className="flex items-start">
                <span className="mr-3">✓</span>
                <span>
                  Thymeleafはspring-boot-starter-thymeleafで追加
                </span>
              </li>
              <li className="flex items-start">
                <span className="mr-3">✓</span>
                <span>
                  th:eachでリスト内の要素をループ処理
                </span>
              </li>
              <li className="flex items-start">
                <span className="mr-3">✓</span>
                <span>
                  th:textでサーバーサイドの値をテキストに置換
                </span>
              </li>
              <li className="flex items-start">
                <span className="mr-3">✓</span>
                <span>
                  th:if/th:unlessで条件分岐を実装
                </span>
              </li>
              <li className="flex items-start">
                <span className="mr-3">✓</span>
                <span>
                  Live Previewでサンプルデータを確認しながら開発
                </span>
              </li>
              <li className="flex items-start">
                <span className="mr-3">✓</span>
                <span>
                  1つの画面で登録フォームと一覧表示を実装
                </span>
              </li>
            </ul>
          </div>
        </Card>

        {/* 戻るボタン */}
        <div className="mt-8">
          <Button
            onClick={() => setLocation("/learning/2")}
            className="w-full bg-teal-600 hover:bg-teal-700 text-white py-3 rounded-lg font-semibold"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            学習ページに戻る
          </Button>
        </div>
      </div>
    </div>
  );
}
