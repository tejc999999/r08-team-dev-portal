import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowLeft, ChevronDown, ChevronUp, Copy, Check } from "lucide-react";
import { useLocation } from "wouter";
import { useState } from "react";

export default function SpringMvcExercise() {
  const [, setLocation] = useLocation();
  const [expandedSections, setExpandedSections] = useState<{
    [key: string]: boolean;
  }>({
    maven: true,
    mvc: true,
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
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-100 py-12 px-4">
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
            Spring MVC演習
          </h1>
          <p className="text-lg text-gray-600">
            Thymeleafテンプレートエンジンを使用した2ページのMVCアプリケーションを作成
          </p>
        </div>

        {/* 内容1: mvnコマンドでSpringBootプロジェクト作成 */}
        <Card className="mb-6 border-l-4 border-l-purple-500 shadow-lg">
          <div className="p-6">
            <button
              onClick={() => toggleSection("maven")}
              className="w-full flex items-center justify-between hover:bg-gray-50 p-2 rounded transition"
            >
              <h2 className="text-2xl font-bold text-gray-900">
                【内容1】SpringBootプロジェクトを作成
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
                  <h3 className="text-xl font-semibold text-purple-700 mb-3">
                    ステップ1：VSCodeでSpringBootのプロジェクトを新規に作成
                  </h3>
                  <p className="text-gray-700 mb-3">
                    VSCodeのコマンドパレット（Ctrl+Shift+P）を開き、「Spring Boot: Create a new Spring Boot Project」を選択します。
                  </p>
                  <p className="text-gray-700 mb-3">
                    以下の設定でプロジェクトを作成してください：
                  </p>
                  <div className="bg-purple-50 p-4 rounded-lg space-y-2">
                    <p className="text-gray-700"><strong>groupId:</strong> com.example</p>
                    <p className="text-gray-700"><strong>artifactId:</strong> spring-mvc-exercise</p>
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-purple-700 mb-3">
                    ステップ2：pom.xmlを修正してSpringBootとThymeleafを追加
                  </h3>
                  <p className="text-gray-700 mb-3">
                    テキストエディタで
                    <code className="bg-gray-200 px-2 py-1 rounded">
                      pom.xml
                    </code>
                    を開き、以下の内容に修正。Thymeleafテンプレートエンジンを追加します：
                  </p>
                  <CodeBlock
                    code={`<?xml version="1.0" encoding="UTF-8"?>
<project xmlns="http://maven.apache.org/POM/4.0.0"
         xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
         xsi:schemaLocation="http://maven.apache.org/POM/4.0.0 
         http://maven.apache.org/xsd/maven-4.0.0.xsd">
    <modelVersion>4.0.0</modelVersion>

    <groupId>com.example</groupId>
    <artifactId>spring-mvc-exercise</artifactId>
    <version>1.0-SNAPSHOT</version>

    <name>spring-mvc-exercise</name>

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
                    id="pom-xml-mvc"
                  />
                </div>

                <div className="bg-purple-100 border-l-4 border-l-purple-500 p-4 rounded">
                  <p className="text-gray-800 font-semibold mb-2">
                    💡 Thymeleafについて
                  </p>
                  <p className="text-gray-700">
                    Thymeleafは、Javaテンプレートエンジンであり、Spring MVCと統合されています。HTMLファイルにサーバーサイドの値を埋め込むことができます。
                  </p>
                </div>
              </div>
            )}
          </div>
        </Card>

        {/* 内容2: Spring MVCアプリケーション作成 */}
        <Card className="mb-6 border-l-4 border-l-pink-500 shadow-lg">
          <div className="p-6">
            <button
              onClick={() => toggleSection("mvc")}
              className="w-full flex items-center justify-between hover:bg-gray-50 p-2 rounded transition"
            >
              <h2 className="text-2xl font-bold text-gray-900">
                【内容2】2ページMVCアプリケーションを作成・実行
              </h2>
              {expandedSections.mvc ? (
                <ChevronUp className="w-6 h-6" />
              ) : (
                <ChevronDown className="w-6 h-6" />
              )}
            </button>

            {expandedSections.mvc && (
              <div className="mt-6 space-y-4">
                <div>
                  <h3 className="text-xl font-semibold text-pink-700 mb-3">
                    ステップ1：メインアプリケーションクラスを作成
                  </h3>
                  <p className="text-gray-700 mb-3">
                    <code className="bg-gray-200 px-2 py-1 rounded">
                      src/main/java/com/example/
                    </code>
                    ディレクトリに
                    <code className="bg-gray-200 px-2 py-1 rounded">
                      Application.java
                    </code>
                    ファイルを作成します：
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
                    id="application-java-mvc"
                  />
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-pink-700 mb-3">
                    ステップ2：コントローラークラスを作成
                  </h3>
                  <p className="text-gray-700 mb-3">
                    <code className="bg-gray-200 px-2 py-1 rounded">
                      src/main/java/com/example/
                    </code>
                    ディレクトリに
                    <code className="bg-gray-200 px-2 py-1 rounded">
                      TextController.java
                    </code>
                    ファイルを作成します。このコントローラーは2つのページを管理します：
                  </p>
                  <CodeBlock
                    code={`package com.example;

import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestParam;

@Controller
public class TextController {

    /**
     * 1ページ目を表示（入力フォーム）
     */
    @GetMapping("/")
    public String showForm(Model model) {
        model.addAttribute("userText", "");
        return "form";
    }

    /**
     * フォーム送信を処理し、2ページ目に遷移
     */
    @PostMapping("/submit")
    public String submitForm(@RequestParam("userText") String userText, Model model) {
        // ユーザーが入力したテキストをModelに追加
        model.addAttribute("userText", userText);
        // 2ページ目のテンプレートに遷移
        return "result";
    }
}`}
                    language="java"
                    id="text-controller"
                  />
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-pink-700 mb-3">
                    ステップ3：1ページ目のテンプレートを作成
                  </h3>
                  <p className="text-gray-700 mb-3">
                    <code className="bg-gray-200 px-2 py-1 rounded">
                      src/main/resources/templates/
                    </code>
                    ディレクトリを作成し、
                    <code className="bg-gray-200 px-2 py-1 rounded">
                      form.html
                    </code>
                    ファイルを作成します：
                  </p>
                  <CodeBlock
                    code={`<!DOCTYPE html>
<html xmlns:th="http://www.thymeleaf.org">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>テキスト入力フォーム</title>
    <style>
        body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            min-height: 100vh;
            display: flex;
            justify-content: center;
            align-items: center;
            margin: 0;
            padding: 20px;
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
            font-size: 28px;
        }
        .form-group {
            margin-bottom: 20px;
        }
        label {
            display: block;
            margin-bottom: 8px;
            color: #555;
            font-weight: 500;
            font-size: 16px;
        }
        input[type="text"] {
            width: 100%;
            padding: 12px;
            border: 2px solid #ddd;
            border-radius: 5px;
            font-size: 16px;
            box-sizing: border-box;
            transition: border-color 0.3s;
        }
        input[type="text"]:focus {
            outline: none;
            border-color: #667eea;
            box-shadow: 0 0 5px rgba(102, 126, 234, 0.3);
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
            transition: transform 0.2s, box-shadow 0.2s;
        }
        button:hover {
            transform: translateY(-2px);
            box-shadow: 0 5px 15px rgba(102, 126, 234, 0.4);
        }
        button:active {
            transform: translateY(0);
        }
        .info {
            background: #f0f4ff;
            border-left: 4px solid #667eea;
            padding: 15px;
            margin-top: 20px;
            border-radius: 5px;
            color: #555;
            font-size: 14px;
            line-height: 1.6;
        }
    </style>
</head>
<body>
    <div class="container">
        <h1>テキスト入力フォーム</h1>
        <form th:action="@{/submit}" method="post">
            <div class="form-group">
                <label for="userText">テキストを入力してください：</label>
                <input type="text" id="userText" name="userText" required placeholder="ここにテキストを入力">
            </div>
            <button type="submit">送信</button>
        </form>
        <div class="info">
            <strong>説明：</strong>テキストボックスにテキストを入力して、送信ボタンをクリックすると、入力したテキストが2ページ目に表示されます。
        </div>
    </div>
</body>
</html>`}
                    language="html"
                    id="form-html"
                  />
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-pink-700 mb-3">
                    ステップ4：2ページ目のテンプレートを作成
                  </h3>
                  <p className="text-gray-700 mb-3">
                    同じく
                    <code className="bg-gray-200 px-2 py-1 rounded">
                      src/main/resources/templates/
                    </code>
                    ディレクトリに
                    <code className="bg-gray-200 px-2 py-1 rounded">
                      result.html
                    </code>
                    ファイルを作成します：
                  </p>
                  <CodeBlock
                    code={`<!DOCTYPE html>
<html xmlns:th="http://www.thymeleaf.org">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>結果表示ページ</title>
    <style>
        body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
            min-height: 100vh;
            display: flex;
            justify-content: center;
            align-items: center;
            margin: 0;
            padding: 20px;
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
            font-size: 28px;
        }
        .result-box {
            background: #fff3cd;
            border: 2px solid #ffc107;
            border-radius: 5px;
            padding: 20px;
            margin-bottom: 20px;
        }
        .result-label {
            color: #856404;
            font-weight: 600;
            margin-bottom: 10px;
            font-size: 14px;
        }
        .result-text {
            color: #333;
            font-size: 20px;
            word-break: break-all;
            background: white;
            padding: 15px;
            border-radius: 5px;
            border-left: 4px solid #ffc107;
        }
        .button-group {
            display: flex;
            gap: 10px;
            margin-top: 20px;
        }
        button {
            flex: 1;
            padding: 12px;
            border: none;
            border-radius: 5px;
            font-size: 16px;
            font-weight: 600;
            cursor: pointer;
            transition: transform 0.2s, box-shadow 0.2s;
        }
        .btn-back {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
        }
        .btn-back:hover {
            transform: translateY(-2px);
            box-shadow: 0 5px 15px rgba(102, 126, 234, 0.4);
        }
        .info {
            background: #e7f3ff;
            border-left: 4px solid #2196F3;
            padding: 15px;
            margin-top: 20px;
            border-radius: 5px;
            color: #555;
            font-size: 14px;
            line-height: 1.6;
        }
    </style>
</head>
<body>
    <div class="container">
        <h1>結果表示ページ</h1>
        <div class="result-box">
            <div class="result-label">入力されたテキスト：</div>
            <div class="result-text" th:text="${'${userText}'}">
                テキストがここに表示されます
            </div>
        </div>
        <div class="button-group">
            <form th:action="@{/}" method="get" style="flex: 1;">
                <button type="submit" class="btn-back" style="width: 100%;">戻る</button>
            </form>
        </div>
        <div class="info">
            <strong>説明：</strong>1ページ目で入力したテキストがModelを経由して、ここに表示されています。このテンプレートでは、Thymeleafの<code>th:text</code>属性を使用して、サーバーサイドから送信されたデータを表示しています。
        </div>
    </div>
</body>
</html>`}
                    language="html"
                    id="result-html"
                  />
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-pink-700 mb-3">
                    ステップ5：application.propertiesを設定
                  </h3>
                  <p className="text-gray-700 mb-3">
                    <code className="bg-gray-200 px-2 py-1 rounded">
                      src/main/resources/application.properties
                    </code>
                    ファイルを編集：
                  </p>
                  <CodeBlock
                    code={`# サーバーポート設定
server.port=8080

# アプリケーション名
spring.application.name=spring-mvc-exercise

# Thymeleaf設定
spring.thymeleaf.cache=false
spring.thymeleaf.encoding=UTF-8

# ログレベル設定
logging.level.root=INFO`}
                    language="properties"
                    id="application-properties-mvc"
                  />
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-pink-700 mb-3">
                    ステップ6：プロジェクトをビルド
                  </h3>
                  <p className="text-gray-700 mb-3">
                    ターミナルでプロジェクトディレクトリに移動し、以下のコマンドを実行：
                  </p>
                  <CodeBlock
                    code="mvn clean package"
                    language="bash"
                    id="mvn-build-mvc"
                  />
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-pink-700 mb-3">
                    ステップ7：アプリケーションを実行
                  </h3>
                  <p className="text-gray-700 mb-3">
                    以下のコマンドでアプリケーションを起動します：
                  </p>
                  <CodeBlock
                    code="mvn spring-boot:run"
                    language="bash"
                    id="mvn-run-mvc"
                  />
                  <p className="text-gray-700 mt-3">
                    または、JARファイルから直接実行：
                  </p>
                  <CodeBlock
                    code="java -jar target/spring-mvc-exercise-1.0-SNAPSHOT.jar"
                    language="bash"
                    id="java-jar-mvc"
                  />
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-pink-700 mb-3">
                    ステップ8：ブラウザで確認
                  </h3>
                  <p className="text-gray-700 mb-3">
                    ブラウザを開いて、以下のURLにアクセスします：
                  </p>
                  <CodeBlock
                    code="http://localhost:8080/"
                    language="text"
                    id="browser-url-mvc"
                  />
                  <p className="text-gray-700 mb-3">
                    <strong>動作確認手順：</strong>
                  </p>
                  <ol className="list-decimal list-inside space-y-2 text-gray-700">
                    <li>1ページ目が表示される（テキストボックスと送信ボタン）</li>
                    <li>テキストボックスに任意のテキストを入力（例：「Hello Spring MVC」）</li>
                    <li>送信ボタンをクリック</li>
                    <li>2ページ目に入力したテキストが表示される</li>
                    <li>「戻る」ボタンをクリックして1ページ目に戻る</li>
                  </ol>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-pink-700 mb-3">
                    ステップ9：アプリケーションを停止
                  </h3>
                  <p className="text-gray-700 mb-3">
                    ターミナルで<code className="bg-gray-200 px-2 py-1 rounded">
                      Ctrl+C
                    </code>
                    を押してアプリケーションを停止します。
                  </p>
                </div>

                <div className="bg-pink-100 border-l-4 border-l-pink-500 p-4 rounded">
                  <p className="text-gray-800 font-semibold mb-3">
                    💡 Spring MVCの重要な概念
                  </p>
                  <ul className="space-y-2 text-gray-700">
                    <li>
                      <strong>@Controller：</strong>
                      このクラスがリクエストを処理するコントローラーであることを示す
                    </li>
                    <li>
                      <strong>@GetMapping / @PostMapping：</strong>
                      HTTPメソッド（GETまたはPOST）に対応するメソッドを指定
                    </li>
                    <li>
                      <strong>Model：</strong>
                      コントローラーからテンプレートにデータを渡すために使用
                    </li>
                    <li>
                      <strong>Thymeleaf：</strong>
                      HTMLテンプレートにサーバーサイドのデータを埋め込むテンプレートエンジン
                    </li>
                    <li>
                      <strong>th:action：</strong>
                      フォームの送信先URLを指定
                    </li>
                    <li>
                      <strong>th:text：</strong>
                      Modelから取得したデータをHTMLに表示
                    </li>
                  </ul>
                </div>

                <div className="bg-pink-100 border-l-4 border-l-pink-500 p-4 rounded">
                  <p className="text-gray-800 font-semibold mb-2">
                    💡 ディレクトリ構造
                  </p>
                  <p className="text-gray-700 mb-2">
                    テンプレートファイルは必ず以下のディレクトリに配置してください：
                  </p>
                  <CodeBlock
                    code="src/main/resources/templates/\n├── form.html\n└── result.html"
                    language="text"
                    id="template-structure"
                  />
                  <p className="text-gray-700 mt-2">
                    Thymeleafは自動的にこのディレクトリからテンプレートを探します。
                  </p>
                </div>

                <div className="bg-pink-100 border-l-4 border-l-pink-500 p-4 rounded">
                  <p className="text-gray-800 font-semibold mb-2">
                    💡 次のステップ
                  </p>
                  <ul className="space-y-2 text-gray-700">
                    <li>
                      <strong>バリデーション：</strong> 入力値の検証を追加
                    </li>
                    <li>
                      <strong>複数フォーム：</strong> 複数のフォームフィールドを扱う
                    </li>
                    <li>
                      <strong>データベース連携：</strong> フォーム送信データをデータベースに保存
                    </li>
                    <li>
                      <strong>エラーハンドリング：</strong> エラー画面を表示
                    </li>
                  </ul>
                </div>
              </div>
            )}
          </div>
        </Card>

        {/* まとめ */}
        <Card className="bg-gradient-to-r from-purple-500 to-pink-600 text-white shadow-lg">
          <div className="p-6">
            <h3 className="text-2xl font-bold mb-4">まとめ</h3>
            <ul className="space-y-2">
              <li className="flex items-start">
                <span className="mr-3">✓</span>
                <span>
                  Mavenアーキタイプを使ってプロジェクトを作成し、Thymeleafを追加
                </span>
              </li>
              <li className="flex items-start">
                <span className="mr-3">✓</span>
                <span>
                  @Controllerと@GetMapping/@PostMappingを使ってリクエストを処理
                </span>
              </li>
              <li className="flex items-start">
                <span className="mr-3">✓</span>
                <span>
                  Modelを使用してコントローラーからテンプレートにデータを渡す
                </span>
              </li>
              <li className="flex items-start">
                <span className="mr-3">✓</span>
                <span>
                  Thymeleafテンプレートでサーバーサイドのデータを表示
                </span>
              </li>
              <li className="flex items-start">
                <span className="mr-3">✓</span>
                <span>
                  2ページのMVCアプリケーションを実装・実行
                </span>
              </li>
            </ul>
          </div>
        </Card>

        {/* 戻るボタン */}
        <div className="mt-8">
          <Button
            onClick={() => setLocation("/learning/2")}
            className="w-full bg-purple-600 hover:bg-purple-700 text-white py-3 rounded-lg font-semibold"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            学習ページに戻る
          </Button>
        </div>
      </div>
    </div>
  );
}
