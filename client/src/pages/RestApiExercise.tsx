import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowLeft, ChevronDown, ChevronUp, Copy, Check } from "lucide-react";
import { useLocation } from "wouter";
import { useState } from "react";

export default function RestApiExercise() {
  const [, setLocation] = useLocation();
  const [expandedSections, setExpandedSections] = useState<{
    [key: string]: boolean;
  }>({
    maven: true,
    api: true,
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
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-cyan-100 py-12 px-4">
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
            REST API演習
          </h1>
          <p className="text-lg text-gray-600">
            GETリクエストでテキストを返すREST APIを作成し、ブラウザで確認する
          </p>
        </div>

        {/* 内容1: SpringBootプロジェクト作成 */}
        <Card className="mb-6 border-l-4 border-l-blue-500 shadow-lg">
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
                    <p className="text-gray-700"><strong>artifactId:</strong> rest-api-exercise</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </Card>

        {/* 内容2: REST APIの作成・実行 */}
        <Card className="mb-6 border-l-4 border-l-cyan-500 shadow-lg">
          <div className="p-6">
            <button
              onClick={() => toggleSection("api")}
              className="w-full flex items-center justify-between hover:bg-gray-50 p-2 rounded transition"
            >
              <h2 className="text-2xl font-bold text-gray-900">
                【内容2】REST APIを作成・実行
              </h2>
              {expandedSections.api ? (
                <ChevronUp className="w-6 h-6" />
              ) : (
                <ChevronDown className="w-6 h-6" />
              )}
            </button>

            {expandedSections.api && (
              <div className="mt-6 space-y-4">
                <div>
                  <h3 className="text-xl font-semibold text-cyan-700 mb-3">
                    ステップ1：REST APIコントローラーを作成
                  </h3>
                  <p className="text-gray-700 mb-3">
                    <code className="bg-gray-200 px-2 py-1 rounded">
                      src/main/java/com/example/
                    </code>
                    ディレクトリに
                    <code className="bg-gray-200 px-2 py-1 rounded">
                      HelloApiController.java
                    </code>
                    ファイルを作成します。このコントローラーはGETリクエストを受け取り、"Hello
                    World"というテキストを返します：
                  </p>
                  <CodeBlock
                    code={`package com.example;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class HelloApiController {

    /**
     * GETリクエストで"Hello World"を返す
     */
    @GetMapping("/api/hello")
    public String getHello() {
        return "Hello World";
    }

    /**
     * GETリクエストでJSON形式でメッセージを返す
     */
    @GetMapping("/api/message")
    public Message getMessage() {
        return new Message("Hello World", "This is a REST API response");
    }

    /**
     * メッセージクラス（内部クラス）
     */
    public static class Message {
        private String title;
        private String content;

        public Message(String title, String content) {
            this.title = title;
            this.content = content;
        }

        public String getTitle() {
            return title;
        }

        public void setTitle(String title) {
            this.title = title;
        }

        public String getContent() {
            return content;
        }

        public void setContent(String content) {
            this.content = content;
        }
    }
}`}
                    language="java"
                    id="hello-api-controller"
                  />
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-cyan-700 mb-3">
                    ステップ2：application.propertiesを設定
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
spring.application.name=rest-api-exercise

# ログレベル設定
logging.level.root=INFO`}
                    language="properties"
                    id="application-properties-rest"
                  />
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-cyan-700 mb-3">
                    ステップ3：プロジェクトをビルド
                  </h3>
                  <p className="text-gray-700 mb-3">
                    ターミナルでプロジェクトディレクトリに移動し、以下のコマンドを実行：
                  </p>
                  <CodeBlock
                    code="mvn clean package"
                    language="bash"
                    id="mvn-build-rest"
                  />
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-cyan-700 mb-3">
                    ステップ4：アプリケーションを実行
                  </h3>
                  <p className="text-gray-700 mb-3">
                    以下のコマンドでアプリケーションを起動します：
                  </p>
                  <CodeBlock
                    code="mvn spring-boot:run"
                    language="bash"
                    id="mvn-run-rest"
                  />
                  <p className="text-gray-700 mt-3">
                    または、JARファイルから直接実行：
                  </p>
                  <CodeBlock
                    code="java -jar target/rest-api-exercise-1.0-SNAPSHOT.jar"
                    language="bash"
                    id="java-jar-rest"
                  />
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-cyan-700 mb-3">
                    ステップ5：ブラウザで確認
                  </h3>
                  <p className="text-gray-700 mb-3">
                    ブラウザを開いて、以下のURLにアクセスします：
                  </p>
                  <CodeBlock
                    code={`http://localhost:8080/api/hello\nhttp://localhost:8080/api/message`}
                    language="text"
                    id="browser-urls-rest"
                  />
                  <p className="text-gray-700 mb-3">
                    以下のように表示されれば成功です：
                  </p>
                  <div className="bg-cyan-50 p-4 rounded-lg space-y-3">
                    <div>
                      <p className="text-gray-700 font-mono font-semibold">
                        <strong>http://localhost:8080/api/hello</strong>
                      </p>
                      <p className="text-gray-700 font-mono">
                        → <span className="text-cyan-700">Hello World</span>
                      </p>
                    </div>
                    <div>
                      <p className="text-gray-700 font-mono font-semibold">
                        <strong>http://localhost:8080/api/message</strong>
                      </p>
                      <p className="text-gray-700 font-mono text-sm">
                        → <span className="text-cyan-700">{"(JSON response)"}</span>
                      </p>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-cyan-700 mb-3">
                    ステップ6：curlコマンドでテスト（オプション）
                  </h3>
                  <p className="text-gray-700 mb-3">
                    ターミナルでcurlコマンドを使ってREST APIをテストすることもできます：
                  </p>
                  <CodeBlock
                    code={`# テキストレスポンスのテスト
curl http://localhost:8080/api/hello

# JSONレスポンスのテスト
curl http://localhost:8080/api/message

# JSONレスポンスを整形して表示
curl http://localhost:8080/api/message | jq .`}
                    language="bash"
                    id="curl-test"
                  />
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-cyan-700 mb-3">
                    ステップ7：アプリケーションを停止
                  </h3>
                  <p className="text-gray-700 mb-3">
                    ターミナルで<code className="bg-gray-200 px-2 py-1 rounded">
                      Ctrl+C
                    </code>
                    を押してアプリケーションを停止します。
                  </p>
                </div>

                <div className="bg-cyan-100 border-l-4 border-l-cyan-500 p-4 rounded">
                  <p className="text-gray-800 font-semibold mb-3">
                    💡 REST APIの重要な概念
                  </p>
                  <ul className="space-y-2 text-gray-700">
                    <li>
                      <strong>@RestController：</strong>
                      このクラスがREST APIのエンドポイントを定義することを示す
                    </li>
                    <li>
                      <strong>@GetMapping：</strong> GETリクエストを処理するメソッドを指定
                    </li>
                    <li>
                      <strong>戻り値：</strong>
                      文字列を返すとテキストレスポンス、オブジェクトを返すとJSON形式で自動変換される
                    </li>
                    <li>
                      <strong>ステータスコード：</strong>
                      デフォルトでは200（OK）が返される
                    </li>
                  </ul>
                </div>

                <div className="bg-cyan-100 border-l-4 border-l-cyan-500 p-4 rounded">
                  <p className="text-gray-800 font-semibold mb-2">
                    💡 次のステップ
                  </p>
                  <ul className="space-y-2 text-gray-700">
                    <li>
                      <strong>パスパラメータ：</strong> 動的なURLを実装する
                    </li>
                    <li>
                      <strong>クエリパラメータ：</strong> URLパラメータを受け取る
                    </li>
                    <li>
                      <strong>POSTメソッド：</strong> データを送信するエンドポイントを実装
                    </li>
                    <li>
                      <strong>エラーハンドリング：</strong> 例外処理を実装
                    </li>
                  </ul>
                </div>
              </div>
            )}
          </div>
        </Card>

        {/* まとめ */}
        <Card className="bg-gradient-to-r from-blue-500 to-cyan-600 text-white shadow-lg">
          <div className="p-6">
            <h3 className="text-2xl font-bold mb-4">まとめ</h3>
            <ul className="space-y-2">
              <li className="flex items-start">
                <span className="mr-3">✓</span>
                <span>
                  Mavenアーキタイプを使ってプロジェクトを作成し、pom.xmlでSpringBootを追加
                </span>
              </li>
              <li className="flex items-start">
                <span className="mr-3">✓</span>
                <span>
                  @RestControllerと@GetMappingを使ってREST APIエンドポイントを実装
                </span>
              </li>
              <li className="flex items-start">
                <span className="mr-3">✓</span>
                <span>
                  テキストレスポンスとJSONレスポンスの両方を返すエンドポイントを作成
                </span>
              </li>
              <li className="flex items-start">
                <span className="mr-3">✓</span>
                <span>
                  mvn spring-boot:runでアプリケーションを実行し、ブラウザで確認
                </span>
              </li>
              <li className="flex items-start">
                <span className="mr-3">✓</span>
                <span>
                  curlコマンドでREST APIをテストする方法を習得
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