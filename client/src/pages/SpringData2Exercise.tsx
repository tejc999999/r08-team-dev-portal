import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { BookOpen, Copy, Check, AlertCircle } from "lucide-react";
import { Link, useLocation } from "wouter";
import { useState } from "react";

const CodeBlock = ({ code, language = "bash" }: { code: string; language?: string }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="relative bg-slate-900 rounded-lg overflow-hidden my-4">
      <div className="flex justify-between items-center px-4 py-2 bg-slate-800">
        <span className="text-xs text-slate-400">{language}</span>
        <button
          onClick={handleCopy}
          className="text-slate-400 hover:text-slate-200 transition-colors"
        >
          {copied ? (
            <Check className="w-4 h-4" />
          ) : (
            <Copy className="w-4 h-4" />
          )}
        </button>
      </div>
      <pre className="p-4 text-sm text-slate-100 overflow-x-auto">
        <code>{code}</code>
      </pre>
    </div>
  );
};

export default function SpringData2Exercise() {
  const [, navigate] = useLocation();

  return (
    <div className="min-h-screen bg-background">
      <div className="border-b border-border bg-gradient-to-br from-primary/5 to-transparent py-12">
        <div className="container">
          <Link href="/learning/2" className="text-sm text-primary hover:underline mb-4 inline-block">
            ← 学習ページに戻る
          </Link>
          <h1 className="text-4xl font-bold text-foreground mb-4">Spring Data演習2</h1>
          <p className="text-lg text-muted-foreground">
            MySQLデータベースへの移行と実装
          </p>
        </div>
      </div>

      <div className="container py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            {/* 内容1: 注意書き */}
            <Card className="p-8 mb-8 border-orange-200 bg-orange-50 dark:bg-orange-950 dark:border-orange-800">
              <div className="flex gap-4">
                <AlertCircle className="w-6 h-6 text-orange-600 dark:text-orange-400 flex-shrink-0 mt-1" />
                <div>
                  <h2 className="text-2xl font-bold text-orange-900 dark:text-orange-100 mb-4">内容1: 重要な注意書き</h2>
                  <p className="text-sm text-orange-800 dark:text-orange-200 mb-4">
                    このコンテンツは、<strong>「9.Spring Data演習」（/spring-data-exercise）の内容でプロジェクトが作成されている前提</strong>です。
                  </p>
                  <p className="text-sm text-orange-800 dark:text-orange-200">
                    Spring Data演習で作成したプロジェクト（H2データベース使用）をベースに、MySQLへの移行を行います。既存のH2設定をMySQLに置き換え、本番環境に近いデータベース環境での開発を体験します。
                  </p>
                </div>
              </div>
            </Card>

            {/* 内容2: MySQLの起動手順 */}
            <Card className="p-8 mb-8">
              <h2 className="text-2xl font-bold text-foreground mb-6">内容2: ローカル開発環境でMySQLを起動する</h2>
              
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-3">前提条件</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    USBメモリ等に保存されたMySQLの実行プログラムを使用して、ローカル開発環境でMySQLを起動します。
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-3">ステップ1: MySQLプログラムの確認</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    USBメモリから以下のファイルを確認します。
                  </p>
                  <CodeBlock code={`USB:/mysql/
├── bin/
│   ├── mysqld.exe          # MySQLサーバー実行ファイル
│   ├── mysql.exe           # MySQLクライアント
│   └── mysqladmin.exe      # MySQL管理ツール
├── data/                   # データベースデータ格納ディレクトリ
└── my.ini                  # MySQL設定ファイル`} language="text" />
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-3">ステップ2: MySQLサーバーの起動</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    コマンドプロンプトまたはPowerShellでMySQLサーバーを起動します。
                  </p>
                  <CodeBlock code={`# USBメモリのドライブレターを確認（例：E:）
E:

# MySQLのbinディレクトリに移動
cd \\mysql\\bin

# MySQLサーバーを起動
mysqld --datadir=..\\data --port=3306

# または、バックグラウンドで起動する場合
start mysqld --datadir=..\\data --port=3306`} language="bash" />
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-3">ステップ3: MySQLサーバーの確認</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    別のコマンドプロンプトウィンドウでMySQLクライアントを実行し、サーバーが起動しているか確認します。
                  </p>
                  <CodeBlock code={`# MySQLクライアントで接続
mysql -u root -p

# パスワード入力（初期状態では空白のため、Enterキーを押す）

# 接続成功時の表示
mysql>`} language="bash" />
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-3">ステップ4: MySQLサーバーの停止</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    開発終了時にMySQLサーバーを停止します。
                  </p>
                  <CodeBlock code={`# MySQLクライアントから実行
mysql> shutdown;

# または、別のコマンドプロンプトから実行
mysqladmin -u root shutdown`} language="bash" />
                </div>
              </div>
            </Card>

            {/* 内容3: プロジェクトのMySQL対応 */}
            <Card className="p-8 mb-8">
              <h2 className="text-2xl font-bold text-foreground mb-6">内容3: プロジェクトをMySQLに対応させる</h2>
              
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-3">ステップ1: pom.xmlの依存関係を更新</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    H2データベースをMySQLドライバに置き換えます。
                  </p>
                  <CodeBlock code={`<!-- H2 Database（削除） -->
<!-- 
<dependency>
    <groupId>com.h2database</groupId>
    <artifactId>h2</artifactId>
    <scope>runtime</scope>
</dependency>
-->

<!-- MySQL Driver（追加） -->
<dependency>
    <groupId>com.mysql</groupId>
    <artifactId>mysql-connector-java</artifactId>
    <version>8.0.33</version>
</dependency>`} language="xml" />
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-3">ステップ2: application.propertiesを更新</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    H2の設定をMySQLの設定に置き換えます。
                  </p>
                  <CodeBlock code={`# H2 Database Configuration（削除）
# spring.datasource.url=jdbc:h2:mem:testdb
# spring.datasource.driverClassName=org.h2.Driver
# spring.datasource.username=sa
# spring.datasource.password=
# spring.h2.console.enabled=true
# spring.h2.console.path=/h2-console
# spring.jpa.database-platform=org.hibernate.dialect.H2Dialect

# MySQL Database Configuration（追加）
spring.datasource.url=jdbc:mysql://localhost:3306/book_db
spring.datasource.driver-class-name=com.mysql.cj.jdbc.Driver
spring.datasource.username=book_user
spring.datasource.password=book_password

# JPA Configuration
spring.jpa.properties.hibernate.dialect=org.hibernate.dialect.MySQLDialect
spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
spring.jpa.properties.hibernate.format_sql=true`} language="properties" />
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-3">ステップ3: Mavenの依存関係を更新</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    IDEでMavenプロジェクトを更新します。
                  </p>
                  <CodeBlock code={`# コマンドラインから実行
mvn clean install

# または、IDEのMaven更新機能を使用
# Eclipse: プロジェクト右クリック → Maven → プロジェクトを更新
# IntelliJ: 右側のMavenパネルから更新アイコンをクリック`} language="bash" />
                </div>
              </div>
            </Card>

            {/* 内容4: MySQL設定 */}
            <Card className="p-8 mb-8">
              <h2 className="text-2xl font-bold text-foreground mb-6">内容4: MySQL側の設定</h2>
              
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-3">ステップ1: データベースの作成</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    MySQLクライアントでデータベースを作成します。
                  </p>
                  <CodeBlock code={`mysql> CREATE DATABASE book_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

# 作成確認
mysql> SHOW DATABASES;`} language="sql" />
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-3">ステップ2: ユーザーの作成</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    アプリケーション用のユーザーを作成します。
                  </p>
                  <CodeBlock code={`# ユーザーの作成
mysql> CREATE USER 'book_user'@'localhost' IDENTIFIED BY 'book_password';

# 権限の付与
mysql> GRANT ALL PRIVILEGES ON book_db.* TO 'book_user'@'localhost';

# 権限の反映
mysql> FLUSH PRIVILEGES;

# 確認
mysql> SELECT User, Host FROM mysql.user;`} language="sql" />
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-3">ステップ3: テーブルの自動作成</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    application.propertiesで「spring.jpa.hibernate.ddl-auto=update」に設定しているため、アプリケーション起動時にテーブルが自動作成されます。
                  </p>
                  <CodeBlock code={`# アプリケーション起動後、テーブルが自動作成されます
# 確認方法：
mysql> USE book_db;
mysql> SHOW TABLES;

# テーブル構造の確認
mysql> SELECT * FROM books;`} language="sql" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-3">テーブル構造（参考）</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    自動作成されるbooksテーブルの構造は以下の通りです。
                  </p>
                  <CodeBlock code={`CREATE TABLE books (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    author VARCHAR(255) NOT NULL,
    isbn VARCHAR(20),
    price DOUBLE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);`} language="sql" />
                </div>
              </div>
            </Card>

            {/* 内容5: データ登録 */}
            <Card className="p-8 mb-8">
              <h2 className="text-2xl font-bold text-foreground mb-6">内容5: MySQLを起動してデータを登録</h2>
              
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-3">ステップ1: MySQLサーバーを起動</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    前述の手順に従ってMySQLサーバーを起動します。
                  </p>
                  <CodeBlock code={`# コマンドプロンプトでMySQLサーバーを起動
E:\\mysql\\bin> mysqld --datadir=..\\data --port=3306`} language="bash" />
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-3">ステップ2: SpringBootアプリケーションを起動</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    IDEまたはコマンドラインからアプリケーションを起動します。
                  </p>
                  <CodeBlock code={`# IDEから起動
# 右クリック → Run As → Spring Boot App

# またはコマンドラインから
mvn spring-boot:run`} language="bash" />
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-3">ステップ3: ブラウザでアプリケーションにアクセス</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    ブラウザで以下のURLにアクセスし、書籍管理画面を表示します。
                  </p>
                  <CodeBlock code={`http://localhost:8080/books`} language="text" />
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-3">ステップ4: 書籍データを登録</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    書籍管理画面でテキストボックスに書籍情報を入力し、登録ボタンをクリックします。
                  </p>
                  <CodeBlock code={`入力例：
書籍名：MySQL完全ガイド
著者：山田太郎
ISBN：978-1234567890
価格：3500

登録ボタンをクリック → 一覧に書籍が表示される`} language="text" />
                </div>
              </div>
            </Card>

            {/* 内容6: データ確認 */}
            <Card className="p-8 mb-8">
              <h2 className="text-2xl font-bold text-foreground mb-6">内容6: MySQLでデータが登録されたことを確認</h2>
              
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-3">ステップ1: MySQLクライアントで接続</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    別のコマンドプロンプトウィンドウでMySQLクライアントを起動し、book_userで接続します。
                  </p>
                  <CodeBlock code={`# MySQLクライアントを起動
E:\\mysql\\bin> mysql -u book_user -p

# パスワード入力
Enter password: book_password

# 接続成功
mysql>`} language="bash" />
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-3">ステップ2: データベースを選択</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    book_dbデータベースを選択します。
                  </p>
                  <CodeBlock code={`mysql> USE book_db;

# 出力
Database changed`} language="sql" />
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-3">ステップ3: テーブルの確認</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    bookテーブルが作成されているか確認します。
                  </p>
                  <CodeBlock code={`mysql> SHOW TABLES;

# 出力
+------------------+
| Tables_in_book_db |
+------------------+
| book             |
+------------------+`} language="sql" />
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-3">ステップ4: 登録されたデータを確認</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    bookテーブルのすべてのレコードを表示します。
                  </p>
                  <CodeBlock code={`mysql> SELECT * FROM book;

# 出力例
+----+--------------------+----------+----------------+-------+
| id | title              | author   | isbn           | price |
+----+--------------------+----------+----------------+-------+
|  1 | Spring入門         | 太郎     | 978-1234567890 | 3000  |
|  2 | Java完全ガイド     | 花子     | 978-0987654321 | 4500  |
|  3 | MySQL完全ガイド    | 山田太郎 | 978-1234567890 | 3500  |
+----+--------------------+----------+----------------+-------+`} language="sql" />
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-3">ステップ5: 特定の書籍を検索</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    WHERE句を使用して特定の書籍を検索します。
                  </p>
                  <CodeBlock code={`# 著者が「太郎」の書籍を検索
mysql> SELECT * FROM books WHERE author = '太郎';

# 価格が3000以上の書籍を検索
mysql> SELECT * FROM books WHERE price >= 3000;

# 書籍名に「MySQL」を含む書籍を検索
mysql> SELECT * FROM books WHERE title LIKE '%MySQL%';`} language="sql" />
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-3">ステップ6: データの更新と削除</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    MySQLでもアプリケーション同様にデータを更新・削除できます。
                  </p>
                  <CodeBlock code={`# IDが3の書籍の価格を4000に更新
mysql> UPDATE book SET price = 4000 WHERE id = 3;

# IDが3の書籍を削除
mysql> DELETE FROM book WHERE id = 3;

# 削除後のデータを確認
mysql> SELECT * FROM book;`} language="sql" />
                </div>
              </div>
            </Card>

            {/* まとめ */}
            <Card className="p-8 mb-8 border-blue-200 bg-blue-50 dark:bg-blue-950 dark:border-blue-800">
              <h2 className="text-2xl font-bold text-blue-900 dark:text-blue-100 mb-4">まとめ</h2>
              <div className="space-y-3 text-sm text-blue-800 dark:text-blue-200">
                <p>
                  このコンテンツでは、Spring Data演習で作成したH2ベースのプロジェクトをMySQLへ移行する方法を学びました。
                </p>
                <p>
                  <strong>重要なポイント：</strong>
                </p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>MySQLはH2と異なり、サーバーを別途起動する必要があります</li>
                  <li>pom.xmlとapplication.propertiesの設定を変更するだけで、コードの変更は最小限です</li>
                  <li>JPAの抽象化により、データベースの切り替えが容易に実現できます</li>
                  <li>MySQLはコマンドラインツールでデータベースを直接操作できます</li>
                  <li>本番環境ではMySQLのようなRDBMSを使用することが一般的です</li>
                </ul>
              </div>
            </Card>

            {/* ナビゲーションボタン */}
            <div className="flex gap-4 mt-8">
              <Button variant="outline" onClick={() => navigate("/learning/2")} className="flex-1">
                学習ページに戻る
              </Button>
            </div>
          </div>

          {/* サイドバー */}
          <div>
            <Card className="p-6 border-border sticky top-20">
              <h3 className="text-lg font-bold text-foreground mb-4">このコンテンツについて</h3>
              <div className="space-y-4 text-sm text-muted-foreground">
                <div>
                  <p className="font-semibold text-foreground mb-2">難易度</p>
                  <p>中級</p>
                </div>
                <div>
                  <p className="font-semibold text-foreground mb-2">所要時間</p>
                  <p>約60分</p>
                </div>
                <div>
                  <p className="font-semibold text-foreground mb-2">学習トピック</p>
                  <ul className="list-disc list-inside space-y-1">
                    <li>MySQL設定</li>
                    <li>データベース移行</li>
                    <li>JDBC設定</li>
                    <li>Hibernateダイアレクト</li>
                  </ul>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
