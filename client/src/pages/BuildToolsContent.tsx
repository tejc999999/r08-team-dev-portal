import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowLeft, ChevronDown, ChevronUp, Copy, Check } from "lucide-react";
import { useLocation } from "wouter";
import { useState } from "react";

export default function BuildToolsContent() {
  const [, setLocation] = useLocation();
  const [expandedSections, setExpandedSections] = useState<{
    [key: string]: boolean;
  }>({
    evolution: true,
    maven: true,
    gradle: true,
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
            ビルドツール（Maven/Gradle）
          </h1>
          <p className="text-lg text-gray-600">
            プロジェクトビルドツールの進化と使用方法を学ぶ
          </p>
        </div>

        {/* 内容1: Ant/make→maven→Gradleの遷移 */}
        <Card className="mb-6 border-l-4 border-l-blue-500 shadow-lg">
          <div className="p-6">
            <button
              onClick={() => toggleSection("evolution")}
              className="w-full flex items-center justify-between hover:bg-gray-50 p-2 rounded transition"
            >
              <h2 className="text-2xl font-bold text-gray-900">
                【内容1】Ant/make→maven→Gradleの遷移
              </h2>
              {expandedSections.evolution ? (
                <ChevronUp className="w-6 h-6" />
              ) : (
                <ChevronDown className="w-6 h-6" />
              )}
            </button>

            {expandedSections.evolution && (
              <div className="mt-6 space-y-4">
                <div>
                  <h3 className="text-xl font-semibold text-blue-700 mb-3">
                    ビルドツールとは
                  </h3>
                  <p className="text-gray-700 leading-relaxed">
                    ビルドツールは、ソースコードをコンパイルし、テストを実行し、実行可能なアプリケーションを生成するプロセスを自動化するツールです。また、プロジェクトの依存ライブラリを管理し、プロジェクト構造を統一化します。
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-blue-700 mb-3">
                    Make時代（1970年代～）
                  </h3>
                  <div className="bg-blue-50 p-4 rounded-lg space-y-2">
                    <p className="text-gray-700">
                      <strong>特徴：</strong> UNIXの標準ビルドツール。Makefileで手動でビルドルールを定義。
                    </p>
                    <p className="text-gray-700">
                      <strong>課題：</strong> 依存関係管理が困難、プロジェクト構造が統一されない、学習曲線が急
                    </p>
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-blue-700 mb-3">
                    Ant時代（2000年代初期）
                  </h3>
                  <div className="bg-blue-50 p-4 rounded-lg space-y-2">
                    <p className="text-gray-700">
                      <strong>特徴：</strong> JavaプロジェクトのためのXMLベースのビルドツール。
                    </p>
                    <p className="text-gray-700">
                      <strong>改善点：</strong> クロスプラットフォーム対応、XMLで柔軟に設定可能
                    </p>
                    <p className="text-gray-700">
                      <strong>課題：</strong> 依存関係管理がない、build.xmlが複雑になりやすい
                    </p>
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-blue-700 mb-3">
                    Maven時代（2000年代中期～）
                  </h3>
                  <div className="bg-blue-50 p-4 rounded-lg space-y-2">
                    <p className="text-gray-700">
                      <strong>特徴：</strong>
                      Javaプロジェクトの標準ビルドツール。「規約優先」の設計。
                    </p>
                    <p className="text-gray-700">
                      <strong>革新点：</strong>
                      中央リポジトリから自動的に依存ライブラリをダウンロード、プロジェクト構造の標準化
                    </p>
                    <p className="text-gray-700">
                      <strong>利点：</strong> 依存関係管理が簡単、pom.xmlで宣言的に定義
                    </p>
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-blue-700 mb-3">
                    Gradle時代（2010年代～現在）
                  </h3>
                  <div className="bg-blue-50 p-4 rounded-lg space-y-2">
                    <p className="text-gray-700">
                      <strong>特徴：</strong>
                      Groovy/Kotlinベースのビルドツール。MavenとAntの利点を統合。
                    </p>
                    <p className="text-gray-700">
                      <strong>革新点：</strong>
                      ビルドスクリプトの柔軟性、高速ビルド、マルチプロジェクト対応
                    </p>
                    <p className="text-gray-700">
                      <strong>利点：</strong>
                      Mavenより簡潔な記述、より高速、AndroidやSpringBootで標準採用
                    </p>
                  </div>
                </div>

                <div className="mt-6">
                  <h3 className="text-xl font-semibold text-blue-700 mb-3">
                    ビルドツール比較表
                  </h3>
                  <div className="overflow-x-auto">
                    <table className="w-full border-collapse text-sm">
                      <thead>
                        <tr className="bg-blue-200">
                          <th className="border border-blue-300 p-2 text-left">
                            項目
                          </th>
                          <th className="border border-blue-300 p-2 text-left">
                            Make
                          </th>
                          <th className="border border-blue-300 p-2 text-left">
                            Ant
                          </th>
                          <th className="border border-blue-300 p-2 text-left">
                            Maven
                          </th>
                          <th className="border border-blue-300 p-2 text-left">
                            Gradle
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td className="border border-blue-300 p-2">
                            依存関係管理
                          </td>
                          <td className="border border-blue-300 p-2">なし</td>
                          <td className="border border-blue-300 p-2">なし</td>
                          <td className="border border-blue-300 p-2">あり</td>
                          <td className="border border-blue-300 p-2">あり</td>
                        </tr>
                        <tr className="bg-gray-50">
                          <td className="border border-blue-300 p-2">
                            設定ファイル
                          </td>
                          <td className="border border-blue-300 p-2">
                            Makefile
                          </td>
                          <td className="border border-blue-300 p-2">
                            build.xml
                          </td>
                          <td className="border border-blue-300 p-2">
                            pom.xml
                          </td>
                          <td className="border border-blue-300 p-2">
                            build.gradle
                          </td>
                        </tr>
                        <tr>
                          <td className="border border-blue-300 p-2">
                            学習難易度
                          </td>
                          <td className="border border-blue-300 p-2">高い</td>
                          <td className="border border-blue-300 p-2">中程度</td>
                          <td className="border border-blue-300 p-2">低い</td>
                          <td className="border border-blue-300 p-2">低い</td>
                        </tr>
                        <tr className="bg-gray-50">
                          <td className="border border-blue-300 p-2">
                            ビルド速度
                          </td>
                          <td className="border border-blue-300 p-2">速い</td>
                          <td className="border border-blue-300 p-2">中程度</td>
                          <td className="border border-blue-300 p-2">遅い</td>
                          <td className="border border-blue-300 p-2">速い</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-blue-700 mb-3 mt-6">
                    リポジトリについて
                  </h3>
                  <div className="bg-blue-50 p-4 rounded-lg space-y-3">
                    <p className="text-gray-700">
                      <strong>リポジトリ（Repository）：</strong>
                      ライブラリやプラグインが保存されている場所。MavenやGradleはここからライブラリをダウンロードします。
                    </p>

                    <div>
                      <p className="text-gray-700 font-semibold mb-2">
                        主要なリポジトリ：
                      </p>
                      <ul className="list-disc list-inside space-y-1 text-gray-700">
                        <li>
                          <strong>Maven Central Repository：</strong>
                          公式の中央リポジトリ。ほとんどのOSSライブラリが登録されている
                        </li>
                        <li>
                          <strong>JCenter：</strong> Bintrayが提供するリポジトリ
                        </li>
                        <li>
                          <strong>ローカルリポジトリ：</strong>
                          開発者のマシンに保存されるリポジトリ。一度ダウンロードしたライブラリはここに保存される
                        </li>
                      </ul>
                    </div>

                    <p className="text-gray-700">
                      <strong>学校内環境での注意：</strong>
                      学校内ネットワークではプロキシサーバー（172.17.0.2:80）を経由してインターネットに接続するため、MavenやGradleの設定にプロキシ情報を追加する必要があります。
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </Card>

        {/* 内容2: Mavenのセットアップ */}
        <Card className="mb-6 border-l-4 border-l-purple-500 shadow-lg">
          <div className="p-6">
            <button
              onClick={() => toggleSection("maven")}
              className="w-full flex items-center justify-between hover:bg-gray-50 p-2 rounded transition"
            >
              <h2 className="text-2xl font-bold text-gray-900">
                【内容2】Mavenのセットアップ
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
                    ステップ1：Mavenのインストール確認
                  </h3>
                  <p className="text-gray-700 mb-3">
                    Mavenがインストールされているか確認します。
                  </p>
                  <CodeBlock
                    code="mvn -version"
                    language="bash"
                    id="maven-version"
                  />
                  <p className="text-gray-700">
                    バージョン情報が表示されればインストール完了です。
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-purple-700 mb-3">
                    ステップ2：Mavenの設定ファイルを編集
                  </h3>
                  <p className="text-gray-700 mb-3">
                    Mavenの設定ファイル（settings.xml）を編集してプロキシ設定を追加します。
                  </p>
                  <p className="text-gray-700 mb-2 font-semibold">
                    設定ファイルの場所：
                  </p>
                  <CodeBlock
                    code="~/.m2/settings.xml"
                    language="text"
                    id="maven-settings-path"
                  />
                  <p className="text-gray-700 mb-3">
                    ファイルが存在しない場合は、以下のコマンドで作成します：
                  </p>
                  <CodeBlock
                    code="mkdir -p ~/.m2"
                    language="bash"
                    id="maven-mkdir"
                  />
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-purple-700 mb-3">
                    ステップ3：settings.xmlにプロキシ設定を追加
                  </h3>
                  <p className="text-gray-700 mb-3">
                    テキストエディタで~/.m2/settings.xmlを開き、以下の内容を追加します：
                  </p>
                  <CodeBlock
                    code={`<?xml version="1.0" encoding="UTF-8"?>
<settings xmlns="http://maven.apache.org/SETTINGS/1.0.0"
          xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
          xsi:schemaLocation="http://maven.apache.org/SETTINGS/1.0.0 
          http://maven.apache.org/xsd/settings-1.0.0.xsd">

  <!-- プロキシ設定 -->
  <proxies>
    <proxy>
      <id>proxy-school</id>
      <active>true</active>
      <protocol>http</protocol>
      <host>172.17.0.2</host>
      <port>80</port>
      <nonProxyHosts>localhost|127.0.0.1</nonProxyHosts>
    </proxy>
  </proxies>

</settings>`}
                    language="xml"
                    id="maven-settings-xml"
                  />
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-purple-700 mb-3">
                    ステップ4：設定の確認
                  </h3>
                  <p className="text-gray-700 mb-3">
                    Mavenが正しく設定されたか確認します：
                  </p>
                  <CodeBlock
                    code="mvn help:describe -Dplugin=org.apache.maven.plugins:maven-compiler-plugin"
                    language="bash"
                    id="maven-test"
                  />
                  <p className="text-gray-700">
                    プラグイン情報が表示されればプロキシ設定が正常に機能しています。
                  </p>
                </div>

                <div className="bg-purple-100 border-l-4 border-l-purple-500 p-4 rounded">
                  <p className="text-gray-800 font-semibold mb-2">
                    💡 Mavenのコマンド例
                  </p>
                  <ul className="space-y-2 text-gray-700">
                    <li>
                      <code className="bg-gray-200 px-2 py-1 rounded">
                        mvn clean
                      </code>
                      - ビルド結果を削除
                    </li>
                    <li>
                      <code className="bg-gray-200 px-2 py-1 rounded">
                        mvn compile
                      </code>
                      - ソースコードをコンパイル
                    </li>
                    <li>
                      <code className="bg-gray-200 px-2 py-1 rounded">
                        mvn test
                      </code>
                      - テストを実行
                    </li>
                    <li>
                      <code className="bg-gray-200 px-2 py-1 rounded">
                        mvn package
                      </code>
                      - JAR/WARファイルを生成
                    </li>
                  </ul>
                </div>
              </div>
            )}
          </div>
        </Card>

        {/* 内容3: Gradleのセットアップ */}
        <Card className="mb-6 border-l-4 border-l-green-500 shadow-lg">
          <div className="p-6">
            <button
              onClick={() => toggleSection("gradle")}
              className="w-full flex items-center justify-between hover:bg-gray-50 p-2 rounded transition"
            >
              <h2 className="text-2xl font-bold text-gray-900">
                【内容3】Gradleのセットアップ
              </h2>
              {expandedSections.gradle ? (
                <ChevronUp className="w-6 h-6" />
              ) : (
                <ChevronDown className="w-6 h-6" />
              )}
            </button>

            {expandedSections.gradle && (
              <div className="mt-6 space-y-4">
                <div>
                  <h3 className="text-xl font-semibold text-green-700 mb-3">
                    ステップ1：Gradleのインストール確認
                  </h3>
                  <p className="text-gray-700 mb-3">
                    Gradleがインストールされているか確認します。
                  </p>
                  <CodeBlock
                    code="gradle -version"
                    language="bash"
                    id="gradle-version"
                  />
                  <p className="text-gray-700">
                    バージョン情報が表示されればインストール完了です。
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-green-700 mb-3">
                    ステップ2：Gradleの設定ファイルを編集
                  </h3>
                  <p className="text-gray-700 mb-3">
                    Gradleの設定ファイル（gradle.properties）を編集してプロキシ設定を追加します。
                  </p>
                  <p className="text-gray-700 mb-2 font-semibold">
                    設定ファイルの場所：
                  </p>
                  <CodeBlock
                    code="~/.gradle/gradle.properties"
                    language="text"
                    id="gradle-properties-path"
                  />
                  <p className="text-gray-700 mb-3">
                    ファイルが存在しない場合は、以下のコマンドで作成します：
                  </p>
                  <CodeBlock
                    code="mkdir -p ~/.gradle"
                    language="bash"
                    id="gradle-mkdir"
                  />
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-green-700 mb-3">
                    ステップ3：gradle.propertiesにプロキシ設定を追加
                  </h3>
                  <p className="text-gray-700 mb-3">
                    テキストエディタで~/.gradle/gradle.propertiesを開き、以下の内容を追加します：
                  </p>
                  <CodeBlock
                    code={`# プロキシ設定
systemProp.http.proxyHost=172.17.0.2
systemProp.http.proxyPort=80
systemProp.https.proxyHost=172.17.0.2
systemProp.https.proxyPort=80

# プロキシを使用しないホスト
systemProp.http.nonProxyHosts=localhost|127.0.0.1`}
                    language="properties"
                    id="gradle-properties"
                  />
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-green-700 mb-3">
                    ステップ4：プロジェクトレベルでのプロキシ設定（オプション）
                  </h3>
                  <p className="text-gray-700 mb-3">
                    プロジェクトディレクトリ内の build.gradle
                    ファイルでもプロキシ設定ができます：
                  </p>
                  <CodeBlock
                    code={`repositories {
    all {
        resolutionStrategy {
            cacheChangingModulesFor 0, 'seconds'
        }
    }
    
    maven {
        url 'https://repo.maven.apache.org/maven2'
        credentials {
            username = System.getProperty('http.proxyUser')
            password = System.getProperty('http.proxyPassword')
        }
    }
}`}
                    language="gradle"
                    id="gradle-build-gradle"
                  />
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-green-700 mb-3">
                    ステップ5：プロジェクトを作成する
                  </h3>
                  <CodeBlock
                    code={`mkdir gradleSample
cd gradleSample
gradle init`}
                    language="bash"
                    id="gradle-init"
                  />
                  <p className="text-gray-700 mb-3">
                    以下のプロンプトに答えてください：
                  </p>
                  <div className="bg-gray-100 p-4 rounded-lg mb-3">
                    <p className="text-gray-700 mb-2"><strong>Select type of project to generate:</strong></p>
                    <p className="text-gray-700 mb-3">2: application を選択</p>
                    
                    <p className="text-gray-700 mb-2"><strong>Select implementation language:</strong></p>
                    <p className="text-gray-700 mb-3">3: Java を選択</p>
                    
                    <p className="text-gray-700 mb-2"><strong>Enter target Java version (min: 7, default: 21):</strong></p>
                    <p className="text-gray-700 mb-3">（そのまま Enter または使用したいバージョンを入力）</p>
                    
                    <p className="text-gray-700 mb-2"><strong>Select build script DSL:</strong></p>
                    <p className="text-gray-700 mb-3">1: Kotlin（最近の推奨）または 2: Groovy を選択</p>
                    
                    <p className="text-gray-700 mb-2"><strong>Select test framework:</strong></p>
                    <p className="text-gray-700 mb-3">1: JUnit 4 や 4: JUnit Jupiter（JUnit 5）など、好みを選択</p>
                    
                    <p className="text-gray-700 mb-2"><strong>Project name, Source package:</strong></p>
                    <p className="text-gray-700">（そのまま Enter でデフォルト値を使用、または任意の名前に変更）</p>
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-green-700 mb-3">
                    ステップ6：設定の確認
                  </h3>
                  <p className="text-gray-700 mb-3">
                    Gradleが正しく設定されたか確認します。プロジェクトディレクトリで以下を実行：
                  </p>
                  <CodeBlock
                    code="gradle tasks"
                    language="bash"
                    id="gradle-test"
                  />
                  <p className="text-gray-700">
                    タスク一覧が表示されればプロキシ設定が正常に機能しています。
                  </p>
                </div>

                <div className="bg-green-100 border-l-4 border-l-green-500 p-4 rounded">
                  <p className="text-gray-800 font-semibold mb-2">
                    💡 Gradleのコマンド例
                  </p>
                  <ul className="space-y-2 text-gray-700">
                    <li>
                      <code className="bg-gray-200 px-2 py-1 rounded">
                        gradle clean
                      </code>
                      - ビルド結果を削除
                    </li>
                    <li>
                      <code className="bg-gray-200 px-2 py-1 rounded">
                        gradle build
                      </code>
                      - プロジェクトをビルド
                    </li>
                    <li>
                      <code className="bg-gray-200 px-2 py-1 rounded">
                        gradle test
                      </code>
                      - テストを実行
                    </li>
                    <li>
                      <code className="bg-gray-200 px-2 py-1 rounded">
                        gradle run
                      </code>
                      - アプリケーションを実行
                    </li>
                  </ul>
                </div>
              </div>
            )}
          </div>
        </Card>

        {/* まとめ */}
        <Card className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white shadow-lg">
          <div className="p-6">
            <h3 className="text-2xl font-bold mb-4">まとめ</h3>
            <ul className="space-y-2">
              <li className="flex items-start">
                <span className="mr-3">✓</span>
                <span>
                  ビルドツールは、Make→Ant→Maven→Gradleと進化し、依存関係管理と自動化が改善されている
                </span>
              </li>
              <li className="flex items-start">
                <span className="mr-3">✓</span>
                <span>
                  Mavenは「規約優先」で設定が少なく、pom.xmlで依存関係を宣言的に管理
                </span>
              </li>
              <li className="flex items-start">
                <span className="mr-3">✓</span>
                <span>
                  Gradleはより柔軟で高速、SpringBootやAndroidで標準採用
                </span>
              </li>
              <li className="flex items-start">
                <span className="mr-3">✓</span>
                <span>
                  学校内環境ではプロキシ設定（172.17.0.2:80）が必須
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