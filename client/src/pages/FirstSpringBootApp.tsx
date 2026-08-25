import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowLeft, ChevronDown, ChevronUp, Copy, Check } from "lucide-react";
import { useLocation } from "wouter";
import { useState } from "react";

export default function FirstSpringBootApp() {
  const [, setLocation] = useLocation();
  const [expandedSections, setExpandedSections] = useState<{
    [key: string]: boolean;
  }>({
    vscode: true,
    maven: true,
    helloworld: true,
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
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-red-100 py-12 px-4">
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
            最初のSpringBootアプリ作成
          </h1>
          <p className="text-lg text-gray-600">
            VSCodeでSpringBootプロジェクトを作成し、Hello Worldアプリを実装・実行する
          </p>
        </div>

        {/* 内容1: VSCodeでSpringBoot開発環境を構築 */}
        <Card className="mb-6 border-l-4 border-l-orange-500 shadow-lg">
          <div className="p-6">
            <button
              onClick={() => toggleSection("vscode")}
              className="w-full flex items-center justify-between hover:bg-gray-50 p-2 rounded transition"
            >
              <h2 className="text-2xl font-bold text-gray-900">
                【内容1】VSCodeでSpringBoot開発環境を構築する
              </h2>
              {expandedSections.vscode ? (
                <ChevronUp className="w-6 h-6" />
              ) : (
                <ChevronDown className="w-6 h-6" />
              )}
            </button>

            {expandedSections.vscode && (
              <div className="mt-6 space-y-4">
                <div>
                  <h3 className="text-xl font-semibold text-orange-700 mb-3">
                    ステップ1：必要なソフトウェアのインストール
                  </h3>
                  <p className="text-gray-700 mb-3">
                    以下のソフトウェアをインストールしてください：
                  </p>
                  <ul className="list-disc list-inside space-y-2 text-gray-700 mb-4">
                    <li>
                      <strong>Java Development Kit (JDK)：</strong> Java 11以上
                    </li>
                    <li>
                      <strong>Maven：</strong> 3.6以上（前のセクションで設定済み）
                    </li>
                    <li>
                      <strong>Visual Studio Code (VSCode)：</strong>
                      最新版
                    </li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-orange-700 mb-3">
                    ステップ2：VSCodeの拡張機能をインストール
                  </h3>
                  <p className="text-gray-700 mb-3">
                    VSCodeで以下の拡張機能をインストールします：
                  </p>
                  <div className="bg-orange-50 p-4 rounded-lg space-y-2">
                    <p className="text-gray-700">
                      <strong>1. Extension Pack for Java</strong>
                    </p>
                    <p className="text-gray-600 ml-4">
                      - Microsoft公式のJava開発パック（Language Support for Java、Debugger for Java、Test Runner for Javaを含む）
                    </p>
                    <p className="text-gray-700 mt-3">
                      <strong>2. Spring Boot Extension Pack</strong>
                    </p>
                    <p className="text-gray-600 ml-4">
                      - Spring Boot開発に必要な拡張機能（Spring Boot Tools、Spring Initializrなど）
                    </p>
                    <p className="text-gray-700 mt-3">
                      <strong>3. Maven for Java</strong>
                    </p>
                    <p className="text-gray-600 ml-4">
                      - MavenプロジェクトのサポートとMavenコマンド実行
                    </p>
                    <p className="text-gray-600 ml-4 text-sm italic">
                      ※ Maven for JavaはExtension Pack for Javaに含まれています
                    </p>
                    <p className="text-gray-700 mt-3">
                      <strong>4. Japanese Language Pack For Visual Studio Code</strong>
                    </p>
                    <p className="text-gray-600 ml-4">
                      - VSCodeのUIを日本語に対応させる拡張機能
                    </p>
                    <p className="text-gray-700 mt-3">
                      <strong>5. Community Server Connectors</strong>
                    </p>
                    <p className="text-gray-600 ml-4">
                      - サーバー接続管理とデプロイメント機能を提供する拡張機能
                    </p>
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-orange-700 mb-3">
                    ステップ3：VSCodeの設定確認
                  </h3>
                  <p className="text-gray-700 mb-3">
                    VSCodeでJavaが正しく認識されているか確認します。
                  </p>
                  <p className="text-gray-700 mb-2">
                    <strong>手順：</strong>
                  </p>
                  <ol className="list-decimal list-inside space-y-2 text-gray-700 mb-4">
                    <li>VSCodeを開く</li>
                    <li>
                      Ctrl+Shift+P（Mac: Cmd+Shift+P）でコマンドパレットを開く
                    </li>
                    <li>「Java: Configure Runtime」と入力して実行</li>
                    <li>JDKのバージョン確認</li>
                  </ol>
                </div>

                <div className="bg-orange-100 border-l-4 border-l-orange-500 p-4 rounded">
                  <p className="text-gray-800 font-semibold mb-2">
                    💡 VSCodeの便利な設定
                  </p>
                  <ul className="space-y-2 text-gray-700">
                    <li>
                      <strong>自動フォーマット：</strong> File &gt; Preferences
                      &gt; Settings で「Format On Save」を有効化
                    </li>
                    <li>
                      <strong>コード補完：</strong> 拡張機能により自動的に有効
                    </li>
                    <li>
                      <strong>デバッグ：</strong> F5キーでデバッグ開始
                    </li>
                  </ul>
                </div>
              </div>
            )}
          </div>
        </Card>

        {/* 内容2: mvnコマンドでSpringBootプロジェクト作成 */}
        <Card className="mb-6 border-l-4 border-l-red-500 shadow-lg">
          <div className="p-6">
            <button
              onClick={() => toggleSection("maven")}
              className="w-full flex items-center justify-between hover:bg-gray-50 p-2 rounded transition"
            >
              <h2 className="text-2xl font-bold text-gray-900">
                【内容2】mvnコマンドを使ってSpringBootプロジェクト作成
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
                  <h3 className="text-xl font-semibold text-red-700 mb-3">
                    ステップ1：プロジェクトディレクトリを作成
                  </h3>
                  <p className="text-gray-700 mb-3">
                    ターミナルで以下のコマンドを実行します：
                  </p>
                  <CodeBlock
                    code="mkdir projects\ncd projects"
                    language="bash"
                    id="mkdir-project"
                  />
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-red-700 mb-3">
                    ステップ2：Mavenアーキタイプを使ってプロジェクト作成
                  </h3>
                  <p className="text-gray-700 mb-3">
                    <strong>【Windows環境（コマンドプロンプト使用）】の場合</strong>
                  </p>
                  <p className="text-gray-700 mb-3">
                    以下のコマンドでSpringBootプロジェクトを作成します：
                  </p>
                  <CodeBlock
                    code={`mvn archetype:generate ^
  -DgroupId=com.example ^
  -DartifactId=hello-springboot ^
  -DarchetypeArtifactId=maven-archetype-quickstart ^
  -DarchetypeVersion=1.4 ^
  -DinteractiveMode=false`}
                    language="bash"
                    id="mvn-archetype"
                  />
                  <p className="text-gray-700 mb-3">
                    <strong>パラメータの説明：</strong>
                  </p>
                  <ul className="list-disc list-inside space-y-1 text-gray-700">
                    <li>
                      <code className="bg-gray-200 px-2 py-1 rounded">
                        groupId
                      </code>
                      - パッケージの最上位ドメイン（例：com.example）
                    </li>
                    <li>
                      <code className="bg-gray-200 px-2 py-1 rounded">
                        artifactId
                      </code>
                      - プロジェクト名
                    </li>
                    <li>
                      <code className="bg-gray-200 px-2 py-1 rounded">
                        archetypeArtifactId
                      </code>
                      - 使用するテンプレート
                    </li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-red-700 mb-3">
                    ステップ3：pom.xmlを修正してSpringBootを追加
                  </h3>
                  <p className="text-gray-700 mb-3">
                    プロジェクトディレクトリに移動：
                  </p>
                  <CodeBlock
                    code="cd hello-springboot"
                    language="bash"
                    id="cd-project"
                  />
                  <p className="text-gray-700 mb-3">
                    pom.xmlを編集して、SpringBootの依存関係を追加します。テキストエディタで
                    <code className="bg-gray-200 px-2 py-1 rounded">
                      pom.xml
                    </code>
                    を開き、以下の内容に修正：
                  </p>
                  <CodeBlock
                    code={`<?xml version="1.0" encoding="UTF-8"?>
<project xmlns="http://maven.apache.org/POM/4.0.0"
         xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
         xsi:schemaLocation="http://maven.apache.org/POM/4.0.0 
         http://maven.apache.org/xsd/maven-4.0.0.xsd">
    <modelVersion>4.0.0</modelVersion>

    <groupId>com.example</groupId>
    <artifactId>hello-springboot</artifactId>
    <version>1.0-SNAPSHOT</version>

    <name>hello-springboot</name>

    <parent>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-starter-parent</artifactId>
        <version>3.1.0</version>
        <relativePath/> <!-- lookup parent from repository -->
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

        <!-- Spring Boot Test -->
        <dependency>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-starter-test</artifactId>
            <scope>test</scope>
        </dependency>

        <dependency>
            <groupId>junit</groupId>
            <artifactId>junit</artifactId>
            <version>4.13.2</version>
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
                    id="pom-xml"
                  />
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-red-700 mb-3">
                    ステップ4：プロジェクト構造を確認
                  </h3>
                  <p className="text-gray-700 mb-3">
                    プロジェクト構造は以下のようになります：
                  </p>
                  <CodeBlock
                    code={`hello-springboot/
├── pom.xml
├── src/
│   ├── main/
│   │   ├── java/
│   │   │   └── com/example/
│   │   │       └── App.java
│   │   └── resources/
│   │       └── application.properties
│   └── test/
│       └── java/
│           └── com/example/
│               └── AppTest.java
└── target/`}
                    language="text"
                    id="project-structure"
                  />
                </div>
              </div>
            )}
          </div>
        </Card>

        {/* 内容3: Hello Worldアプリ作成・実行 */}
        <Card className="mb-6 border-l-4 border-l-green-500 shadow-lg">
          <div className="p-6">
            <button
              onClick={() => toggleSection("helloworld")}
              className="w-full flex items-center justify-between hover:bg-gray-50 p-2 rounded transition"
            >
              <h2 className="text-2xl font-bold text-gray-900">
                【内容3】Hello Worldアプリを作成・実行
              </h2>
              {expandedSections.helloworld ? (
                <ChevronUp className="w-6 h-6" />
              ) : (
                <ChevronDown className="w-6 h-6" />
              )}
            </button>

            {expandedSections.helloworld && (
              <div className="mt-6 space-y-4">
                <div>
                  <h3 className="text-xl font-semibold text-green-700 mb-3">
                    ステップ1：メインアプリケーションクラスを作成
                  </h3>
                  <p className="text-gray-700 mb-3">
                    <code className="bg-gray-200 px-2 py-1 rounded">
                      src/main/java/com/example/
                    </code>
                    ディレクトリにある既存の
                    <code className="bg-gray-200 px-2 py-1 rounded">
                      App.java
                    </code>
                    ファイルを以下の内容に書き換えます：
                  </p>
                  <CodeBlock
                    code={`package com.example;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class App {

    public static void main(String[] args) {
        SpringApplication.run(App.class, args);
    }
}`}
                    language="java"
                    id="application-java"
                  />
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-green-700 mb-3">
                    ステップ2：コントローラークラスを作成
                  </h3>
                  <p className="text-gray-700 mb-3">
                    <code className="bg-gray-200 px-2 py-1 rounded">
                      src/main/java/com/example/
                    </code>
                    ディレクトリに
                    <code className="bg-gray-200 px-2 py-1 rounded">
                      HelloController.java
                    </code>
                    ファイルを作成します：
                  </p>
                  <CodeBlock
                    code={`package com.example;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class HelloController {

    @GetMapping("/")
    public String hello() {
        return "Hello World";
    }

    @GetMapping("/hello")
    public String helloWithName() {
        return "Hello, Spring Boot!";
    }
}`}
                    language="java"
                    id="hello-controller"
                  />
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-green-700 mb-3">
                    ステップ3：application.propertiesを設定
                  </h3>
                  <p className="text-gray-700 mb-3">
                    <code className="bg-gray-200 px-2 py-1 rounded">
                      src/main/resources/application.properties
                    </code>
                    ファイルを編集して、サーバーポートを設定します：
                  </p>
                  <CodeBlock
                    code={`# サーバーポート設定
server.port=8080

# アプリケーション名
spring.application.name=hello-springboot`}
                    language="properties"
                    id="application-properties"
                  />
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-green-700 mb-3">
                    ステップ4：プロジェクトをビルド
                  </h3>
                  <p className="text-gray-700 mb-3">
                    ターミナルでプロジェクトディレクトリに移動し、以下のコマンドを実行：
                  </p>
                  <CodeBlock
                    code="mvn clean package"
                    language="bash"
                    id="mvn-build"
                  />
                  <p className="text-gray-700">
                    ビルドが成功すると、
                    <code className="bg-gray-200 px-2 py-1 rounded">
                      target/
                    </code>
                    ディレクトリにJARファイルが生成されます。
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-green-700 mb-3">
                    ステップ5：アプリケーションを実行
                  </h3>
                  <p className="text-gray-700 mb-3">
                    以下のコマンドでアプリケーションを起動します：
                  </p>
                  <CodeBlock
                    code="mvn spring-boot:run"
                    language="bash"
                    id="mvn-run"
                  />
                  <p className="text-gray-700">
                    または、JARファイルから直接実行：
                  </p>
                  <CodeBlock
                    code="java -jar target/hello-springboot-1.0-SNAPSHOT.jar"
                    language="bash"
                    id="java-jar"
                  />
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-green-700 mb-3">
                    ステップ6：ブラウザで確認
                  </h3>
                  <p className="text-gray-700 mb-3">
                    ブラウザを開いて、以下のURLにアクセスします：
                  </p>
                  <CodeBlock
                    code={`http://localhost:8080/\nhttp://localhost:8080/hello`}
                    language="text"
                    id="browser-urls"
                  />
                  <p className="text-gray-700">
                    以下のように表示されれば成功です：
                  </p>
                  <div className="bg-green-50 p-4 rounded-lg mt-3">
                    <p className="text-gray-700 font-mono">
                      <strong>http://localhost:8080/</strong> →{" "}
                      <span className="text-green-700">Hello World</span>
                    </p>
                    <p className="text-gray-700 font-mono">
                      <strong>http://localhost:8080/hello</strong> →{" "}
                      <span className="text-green-700">Hello, Spring Boot!</span>
                    </p>
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-green-700 mb-3">
                    ステップ7：アプリケーションを停止
                  </h3>
                  <p className="text-gray-700 mb-3">
                    ターミナルで<code className="bg-gray-200 px-2 py-1 rounded">
                      Ctrl+C
                    </code>
                    を押してアプリケーションを停止します。
                  </p>
                </div>

                <div className="bg-green-100 border-l-4 border-l-green-500 p-4 rounded">
                  <p className="text-gray-800 font-semibold mb-2">
                    💡 トラブルシューティング
                  </p>
                  <ul className="space-y-2 text-gray-700">
                    <li>
                      <strong>ポート8080が使用中：</strong>
                      application.propertiesでserver.portを別の番号に変更
                    </li>
                    <li>
                      <strong>ビルドエラー：</strong> pom.xmlの依存関係を確認
                    </li>
                    <li>
                      <strong>クラスが見つからない：</strong>
                      パッケージ名とディレクトリ構造が一致しているか確認
                    </li>
                  </ul>
                </div>
              </div>
            )}
          </div>
        </Card>

        {/* まとめ */}
        <Card className="bg-gradient-to-r from-orange-500 to-red-600 text-white shadow-lg">
          <div className="p-6">
            <h3 className="text-2xl font-bold mb-4">まとめ</h3>
            <ul className="space-y-2">
              <li className="flex items-start">
                <span className="mr-3">✓</span>
                <span>
                  VSCodeに拡張機能をインストールすることで、Java/SpringBoot開発環境が整備される
                </span>
              </li>
              <li className="flex items-start">
                <span className="mr-3">✓</span>
                <span>
                  Mavenアーキタイプを使ってプロジェクトを作成し、pom.xmlでSpringBootを追加
                </span>
              </li>
              <li className="flex items-start">
                <span className="mr-3">✓</span>
                <span>
                  @RestControllerと@GetMappingを使ってシンプルなREST APIを実装
                </span>
              </li>
              <li className="flex items-start">
                <span className="mr-3">✓</span>
                <span>
                  mvn spring-boot:runでアプリケーションを実行し、ブラウザで確認
                </span>
              </li>
            </ul>
          </div>
        </Card>

        {/* 戻るボタン */}
        <div className="mt-8">
          <Button
            onClick={() => setLocation("/learning/2")}
            className="w-full bg-orange-600 hover:bg-orange-700 text-white py-3 rounded-lg font-semibold"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            学習ページに戻る
          </Button>
        </div>
      </div>
    </div>
  );
}
