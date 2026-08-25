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

export default function SpringValidationExercise() {
  const [, navigate] = useLocation();

  return (
    <div className="min-h-screen bg-background">
      <div className="border-b border-border bg-gradient-to-br from-primary/5 to-transparent py-12">
        <div className="container">
          <Link href="/learning/2" className="text-sm text-primary hover:underline mb-4 inline-block">
            ← 学習ページに戻る
          </Link>
          <h1 className="text-4xl font-bold text-foreground mb-4">SpringValidation演習</h1>
          <p className="text-lg text-muted-foreground">
            入力値検証とカスタムバリデーション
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
                    Spring Data演習で作成したプロジェクト（H2またはMySQL使用）をベースに、Validationを使用した入力値検証機構を追加します。
                  </p>
                </div>
              </div>
            </Card>

            {/* 内容2: Validationアノテーション */}
            <Card className="p-8 mb-8">
              <h2 className="text-2xl font-bold text-foreground mb-6">内容2: Validationのアノテーション</h2>
              
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-3">Validationとは</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Validationは、ユーザーが入力したデータが要件を満たしているかを検証するプロセスです。Spring Bootでは、Jakarta Bean Validation（旧 javax.validation）を使用して、宣言的にバリデーションルールを定義できます。
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-3">代表的なアノテーション</h3>
                  <div className="space-y-4">
                    <div className="border-l-4 border-primary pl-4 py-2">
                      <p className="font-semibold text-sm text-foreground">@NotNull</p>
                      <p className="text-xs text-muted-foreground">値がnullでないことを検証</p>
                      <CodeBlock code={`@NotNull(message = "名前は必須です")
private String name;`} language="java" />
                    </div>

                    <div className="border-l-4 border-primary pl-4 py-2">
                      <p className="font-semibold text-sm text-foreground">@NotBlank</p>
                      <p className="text-xs text-muted-foreground">文字列が空白でないことを検証（空文字列やスペースのみを拒否）</p>
                      <CodeBlock code={`@NotBlank(message = "タイトルは必須です")
private String title;`} language="java" />
                    </div>

                    <div className="border-l-4 border-primary pl-4 py-2">
                      <p className="font-semibold text-sm text-foreground">@NotEmpty</p>
                      <p className="text-xs text-muted-foreground">コレクションが空でないことを検証</p>
                      <CodeBlock code={`@NotEmpty(message = "リストは空にできません")
private List<String> items;`} language="java" />
                    </div>

                    <div className="border-l-4 border-primary pl-4 py-2">
                      <p className="font-semibold text-sm text-foreground">@Size</p>
                      <p className="text-xs text-muted-foreground">文字列やコレクションのサイズを検証</p>
                      <CodeBlock code={`@Size(min = 3, max = 50, message = "タイトルは3〜50文字である必要があります")
private String title;`} language="java" />
                    </div>

                    <div className="border-l-4 border-primary pl-4 py-2">
                      <p className="font-semibold text-sm text-foreground">@Min / @Max</p>
                      <p className="text-xs text-muted-foreground">数値の最小値・最大値を検証</p>
                      <CodeBlock code={`@Min(value = 0, message = "価格は0以上である必要があります")
@Max(value = 1000000, message = "価格は1000000以下である必要があります")
private Double price;`} language="java" />
                    </div>

                    <div className="border-l-4 border-primary pl-4 py-2">
                      <p className="font-semibold text-sm text-foreground">@Email</p>
                      <p className="text-xs text-muted-foreground">メールアドレス形式を検証</p>
                      <CodeBlock code={`@Email(message = "有効なメールアドレスを入力してください")
private String email;`} language="java" />
                    </div>

                    <div className="border-l-4 border-primary pl-4 py-2">
                      <p className="font-semibold text-sm text-foreground">@Pattern</p>
                      <p className="text-xs text-muted-foreground">正規表現パターンを検証</p>
                      <CodeBlock code={`@Pattern(regexp = "^[0-9]{3}-[0-9]{4}-[0-9]{4}$", message = "電話番号の形式が正しくありません")
private String phoneNumber;`} language="java" />
                    </div>

                    <div className="border-l-4 border-primary pl-4 py-2">
                      <p className="font-semibold text-sm text-foreground">@Positive / @Negative</p>
                      <p className="text-xs text-muted-foreground">正の数・負の数を検証</p>
                      <CodeBlock code={`@Positive(message = "価格は正の数である必要があります")
private Double price;`} language="java" />
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-3">pom.xmlに依存関係を追加</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Spring Boot Starter Validationを追加します。
                  </p>
                  <CodeBlock code={`<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-validation</artifactId>
</dependency>`} language="xml" />
                </div>
              </div>
            </Card>

            {/* 内容3: エラーチェック機構の追加 */}
            <Card className="p-8 mb-8">
              <h2 className="text-2xl font-bold text-foreground mb-6">内容3: エラーチェック機構の追加</h2>
              
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-3">ステップ1: BookFormクラスにバリデーションアノテーションを追加</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Formクラスに検証ルールを定義します。
                  </p>
                  <CodeBlock code={`package com.example.form;

import jakarta.validation.constraints.*;

public class BookForm {
    @NotBlank(message = "タイトルは必須です")
    @Size(min = 1, max = 100, message = "タイトルは1〜100文字である必要があります")
    private String title;

    @NotBlank(message = "著者は必須です")
    @Size(min = 1, max = 100, message = "著者は1〜100文字である必要があります")
    private String author;

    @NotBlank(message = "ISBNは必須です")
    @Pattern(regexp = "^[0-9]{3}-[0-9]{10}$|^[0-9]{13}$", message = "ISBNの形式が正しくありません")
    private String isbn;

    @NotNull(message = "価格は必須です")
    @Positive(message = "価格は正の数である必要があります")
    @Max(value = 1000000, message = "価格は1000000以下である必要があります")
    private Double price;

    // ゲッター・セッター
    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }

    public String getAuthor() { return author; }
    public void setAuthor(String author) { this.author = author; }

    public String getIsbn() { return isbn; }
    public void setIsbn(String isbn) { this.isbn = isbn; }

    public Double getPrice() { return price; }
    public void setPrice(Double price) { this.price = price; }
}`} language="java" />
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-3">ステップ2: BookControllerを修正</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    @Validアノテーションを使用して、フォーム送信時にバリデーションを実行します。
                  </p>
                  <CodeBlock code={`package com.example.controller;

import com.example.form.BookForm;
import com.example.model.Book;
import com.example.service.BookService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.validation.BindingResult;
import org.springframework.web.bind.annotation.*;

@Controller
@RequestMapping("/books")
public class BookController {
    @Autowired
    private BookService bookService;

    // 一覧表示
    @GetMapping
    public String listBooks(Model model) {
        model.addAttribute("books", bookService.getAllBooks());
        model.addAttribute("bookForm", new BookForm());
        return "books";
    }

    // 書籍登録（バリデーション付き）
    @PostMapping("/create")
    public String createBook(@Valid @ModelAttribute BookForm bookForm, BindingResult result, Model model) {
        if (result.hasErrors()) {
            // バリデーションエラーがある場合、一覧画面に戻す
            model.addAttribute("books", bookService.getAllBooks());
            return "books";
        }

        // バリデーション成功時、Bookオブジェクトに変換して保存
        Book book = new Book();
        book.setTitle(bookForm.getTitle());
        book.setAuthor(bookForm.getAuthor());
        book.setIsbn(bookForm.getIsbn());
        book.setPrice(bookForm.getPrice());
        bookService.createBook(book);

        return "redirect:/books";
    }

    // 編集画面表示
    @GetMapping("/edit")
    public String editBookForm(@RequestParam Long id, Model model) {
        Book book = bookService.getBookById(id).orElse(null);
        if (book != null) {
            BookForm bookForm = new BookForm();
            bookForm.setTitle(book.getTitle());
            bookForm.setAuthor(book.getAuthor());
            bookForm.setIsbn(book.getIsbn());
            bookForm.setPrice(book.getPrice());
            model.addAttribute("bookForm", bookForm);
            model.addAttribute("bookId", id);
            return "edit";
        }
        return "redirect:/books";
    }

    // 書籍更新（バリデーション付き）
    @PostMapping("/edit")
    public String updateBook(@RequestParam Long id, @Valid @ModelAttribute BookForm bookForm, BindingResult result, Model model) {
        if (result.hasErrors()) {
            // バリデーションエラーがある場合、編集画面に戻す
            model.addAttribute("bookId", id);
            return "edit";
        }

        // バリデーション成功時、書籍を更新
        Book bookDetails = new Book();
        bookDetails.setTitle(bookForm.getTitle());
        bookDetails.setAuthor(bookForm.getAuthor());
        bookDetails.setIsbn(bookForm.getIsbn());
        bookDetails.setPrice(bookForm.getPrice());
        bookService.updateBook(id, bookDetails);

        return "redirect:/books";
    }

    // 削除
    @PostMapping("/delete")
    public String deleteBook(@RequestParam Long id) {
        bookService.deleteBook(id);
        return "redirect:/books";
    }
}`} language="java" />
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-3">ステップ3: HTMLテンプレートにエラーメッセージを表示</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Thymeleafを使用してエラーメッセージを表示します。
                  </p>
                  <CodeBlock code={`<!-- books.html -->
<form th:action="@{/books/create}" th:object="\${bookForm}" method="post">
    <div>
        <label>タイトル</label>
        <input type="text" th:field="*{title}" />
        <span th:if="\${#fields.hasErrors('title')}" th:errors="*{title}"></span>
    </div>

    <div>
        <label>著者</label>
        <input type="text" th:field="*{author}" />
        <span th:if="\${#fields.hasErrors('author')}" th:errors="*{author}"></span>
    </div>

    <div>
        <label>ISBN</label>
        <input type="text" th:field="*{isbn}" />
        <span th:if="\${#fields.hasErrors('isbn')}" th:errors="*{isbn}"></span>
    </div>

    <div>
        <label>価格</label>
        <input type="number" th:field="*{price}" />
        <span th:if="\${#fields.hasErrors('price')}" th:errors="*{price}"></span>
    </div>

    <button type="submit">登録</button>
</form>`} language="html" />
                </div>
              </div>
            </Card>

            {/* 内容4: エラーチェックの確認 */}
            <Card className="p-8 mb-8">
              <h2 className="text-2xl font-bold text-foreground mb-6">内容4: エラーチェックが行われることを確認</h2>
              
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-3">テストケース1: 空のタイトルで登録</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    タイトルを空のまま登録ボタンをクリック。
                  </p>
                  <CodeBlock code={`入力値：
タイトル: （空白）
著者: 太郎
ISBN: 978-1234567890
価格: 3000

期待される結果：
- 「タイトルは必須です」というエラーメッセージが表示される
- 一覧画面に戻らず、入力画面のまま表示される`} language="text" />
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-3">テストケース2: 無効なISBN形式</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    ISBN形式が正しくない値で登録。
                  </p>
                  <CodeBlock code={`入力値：
タイトル: Spring入門
著者: 太郎
ISBN: 12345（不正な形式）
価格: 3000

期待される結果：
- 「ISBNの形式が正しくありません」というエラーメッセージが表示される
- 入力画面のまま表示される`} language="text" />
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-3">テストケース3: 負の価格で登録</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    負の価格で登録。
                  </p>
                  <CodeBlock code={`入力値：
タイトル: Spring入門
著者: 太郎
ISBN: 978-1234567890
価格: -1000

期待される結果：
- 「価格は正の数である必要があります」というエラーメッセージが表示される
- 入力画面のまま表示される`} language="text" />
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-3">テストケース4: すべての値が正しい場合</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    すべての値が検証ルールを満たす場合。
                  </p>
                  <CodeBlock code={`入力値：
タイトル: Spring入門
著者: 太郎
ISBN: 978-1234567890
価格: 3000

期待される結果：
- エラーメッセージが表示されない
- 書籍が登録される
- 一覧画面にリダイレクトされる`} language="text" />
                </div>
              </div>
            </Card>

            {/* 内容5: カスタムバリデーション */}
            <Card className="p-8 mb-8">
              <h2 className="text-2xl font-bold text-foreground mb-6">内容5: カスタムバリデーションの作成</h2>
              
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-3">ステップ1: カスタムアノテーションを作成</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    ISBNが有効な形式であることを確認するカスタムアノテーションを作成します。
                  </p>
                  <CodeBlock code={`package com.example.validation;

import jakarta.validation.Constraint;
import jakarta.validation.Payload;
import java.lang.annotation.*;

@Target({ElementType.FIELD})
@Retention(RetentionPolicy.RUNTIME)
@Constraint(validatedBy = ValidISBNValidator.class)
@Documented
public @interface ValidISBN {
    String message() default "ISBNの形式が正しくありません";
    Class<?>[] groups() default {};
    Class<? extends Payload>[] payload() default {};
}`} language="java" />
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-3">ステップ2: バリデータクラスを実装</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    実際の検証ロジックを実装します。
                  </p>
                  <CodeBlock code={`package com.example.validation;

import jakarta.validation.ConstraintValidator;
import jakarta.validation.ConstraintValidatorContext;

public class ValidISBNValidator implements ConstraintValidator<ValidISBN, String> {
    @Override
    public void initialize(ValidISBN annotation) {
    }

    @Override
    public boolean isValid(String value, ConstraintValidatorContext context) {
        if (value == null) {
            return true; // @NotNullで別途チェック
        }

        // ISBN-10形式: 978-1234567890 または ISBN-13形式: 9781234567890
        return value.matches("^[0-9]{3}-[0-9]{10}$|^[0-9]{13}$");
    }
}`} language="java" />
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-3">ステップ3: 別のカスタムバリデーションの例</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    価格が適切な範囲内であることを確認するカスタムバリデーション。
                  </p>
                  <CodeBlock code={`package com.example.validation;

import jakarta.validation.Constraint;
import jakarta.validation.Payload;
import java.lang.annotation.*;

@Target({ElementType.FIELD})
@Retention(RetentionPolicy.RUNTIME)
@Constraint(validatedBy = ValidPriceValidator.class)
@Documented
public @interface ValidPrice {
    String message() default "価格は100〜1000000の範囲である必要があります";
    Class<?>[] groups() default {};
    Class<? extends Payload>[] payload() default {};
}

// バリデータ
class ValidPriceValidator implements ConstraintValidator<ValidPrice, Double> {
    private static final double MIN_PRICE = 100;
    private static final double MAX_PRICE = 1000000;

    @Override
    public void initialize(ValidPrice annotation) {
    }

    @Override
    public boolean isValid(Double value, ConstraintValidatorContext context) {
        if (value == null) {
            return true;
        }
        return value >= MIN_PRICE && value <= MAX_PRICE;
    }
}`} language="java" />
                </div>
              </div>
            </Card>

            {/* 内容6: カスタムバリデーションの使用 */}
            <Card className="p-8 mb-8">
              <h2 className="text-2xl font-bold text-foreground mb-6">内容6: カスタムバリデーションの使用</h2>
              
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-3">ステップ1: BookFormを修正</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    カスタムアノテーションをBookFormに適用します。
                  </p>
                  <CodeBlock code={`package com.example.form;

import jakarta.validation.constraints.*;
import com.example.validation.ValidISBN;
import com.example.validation.ValidPrice;

public class BookForm {
    @NotBlank(message = "タイトルは必須です")
    @Size(min = 1, max = 100, message = "タイトルは1〜100文字である必要があります")
    private String title;

    @NotBlank(message = "著者は必須です")
    @Size(min = 1, max = 100, message = "著者は1〜100文字である必要があります")
    private String author;

    @NotBlank(message = "ISBNは必須です")
    @ValidISBN  // カスタムバリデーション
    private String isbn;

    @NotNull(message = "価格は必須です")
    @ValidPrice  // カスタムバリデーション
    private Double price;

    // ゲッター・セッター
    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }

    public String getAuthor() { return author; }
    public void setAuthor(String author) { this.author = author; }

    public String getIsbn() { return isbn; }
    public void setIsbn(String isbn) { this.isbn = isbn; }

    public Double getPrice() { return price; }
    public void setPrice(Double price) { this.price = price; }
}`} language="java" />
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-3">ステップ2: エラーメッセージの確認</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    カスタムバリデーションが機能することを確認します。
                  </p>
                  <CodeBlock code={`テストケース1: 無効なISBN
入力値: 12345
期待される結果: 「ISBNの形式が正しくありません」と表示

テストケース2: 無効な価格
入力値: 50（最小値100未満）
期待される結果: 「価格は100〜1000000の範囲である必要があります」と表示

テストケース3: 有効な値
入力値: ISBN: 978-1234567890, 価格: 3000
期待される結果: エラーなく登録される`} language="text" />
                </div>
              </div>
            </Card>

            {/* 内容7: Bootstrap適用 */}
            <Card className="p-8 mb-8">
              <h2 className="text-2xl font-bold text-foreground mb-6">内容7: Bootstrapを適用して見た目を整える</h2>
              
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-3">ステップ1: pom.xmlにBootstrapを追加</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Webjarsを使用してBootstrapを追加します。
                  </p>
                  <CodeBlock code={`<dependency>
    <groupId>org.webjars</groupId>
    <artifactId>bootstrap</artifactId>
    <version>5.3.0</version>
</dependency>`} language="xml" />
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-3">ステップ2: HTMLテンプレートを修正</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Bootstrapクラスを適用してUIを整えます。
                  </p>
                  <CodeBlock code={`<!DOCTYPE html>
<html xmlns:th="http://www.thymeleaf.org">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>書籍管理</title>
    <link rel="stylesheet" href="/webjars/bootstrap/5.3.0/css/bootstrap.min.css">
</head>
<body>
    <div class="container mt-5">
        <h1 class="mb-4">書籍管理システム</h1>

        <!-- 登録フォーム -->
        <div class="card mb-4">
            <div class="card-header bg-primary text-white">
                <h5 class="mb-0">書籍を登録</h5>
            </div>
            <div class="card-body">
                <form th:action="@{/books/create}" th:object="\${bookForm}" method="post">
                    <div class="mb-3">
                        <label for="title" class="form-label">タイトル</label>
                        <input type="text" class="form-control" id="title" th:field="*{title}" />
                        <div class="invalid-feedback" th:if="\${#fields.hasErrors('title')}" th:errors="*{title}"></div>
                    </div>

                    <div class="mb-3">
                        <label for="author" class="form-label">著者</label>
                        <input type="text" class="form-control" id="author" th:field="*{author}" />
                        <div class="invalid-feedback" th:if="\${#fields.hasErrors('author')}" th:errors="*{author}"></div>
                    </div>

                    <div class="mb-3">
                        <label for="isbn" class="form-label">ISBN</label>
                        <input type="text" class="form-control" id="isbn" th:field="*{isbn}" />
                        <div class="invalid-feedback" th:if="\${#fields.hasErrors('isbn')}" th:errors="*{isbn}"></div>
                    </div>

                    <div class="mb-3">
                        <label for="price" class="form-label">価格</label>
                        <input type="number" class="form-control" id="price" th:field="*{price}" />
                        <div class="invalid-feedback" th:if="\${#fields.hasErrors('price')}" th:errors="*{price}"></div>
                    </div>

                    <button type="submit" class="btn btn-primary">登録</button>
                </form>
            </div>
        </div>

        <!-- 一覧表示 -->
        <div class="card">
            <div class="card-header bg-secondary text-white">
                <h5 class="mb-0">登録済み書籍</h5>
            </div>
            <div class="card-body">
                <table class="table table-striped">
                    <thead>
                        <tr>
                            <th>タイトル</th>
                            <th>著者</th>
                            <th>ISBN</th>
                            <th>価格</th>
                            <th>操作</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr th:each="book : \${books}">
                            <td th:text="\${book.title}"></td>
                            <td th:text="\${book.author}"></td>
                            <td th:text="\${book.isbn}"></td>
                            <td th:text="\${book.price}"></td>
                            <td>
                                <a th:href="@{/books/edit(id=\${book.id})}" class="btn btn-sm btn-warning">編集</a>
                                <form th:action="@{/books/delete(id=\${book.id})}" method="post" style="display:inline;">
                                    <button type="submit" class="btn btn-sm btn-danger">削除</button>
                                </form>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    </div>

    <script src="/webjars/bootstrap/5.3.0/js/bootstrap.bundle.min.js"></script>
</body>
</html>`} language="html" />
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-3">ステップ3: エラーメッセージのスタイリング</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    CSSを使用してエラーメッセージを赤色で表示します。
                  </p>
                  <CodeBlock code={`<!-- HTML内に追加 -->
<style>
    .invalid-feedback {
        display: block;
        color: #dc3545;
        font-size: 0.875rem;
        margin-top: 0.25rem;
    }

    .form-control.is-invalid {
        border-color: #dc3545;
    }

    .form-control.is-invalid:focus {
        border-color: #dc3545;
        box-shadow: 0 0 0 0.2rem rgba(220, 53, 69, 0.25);
    }
</style>`} language="html" />
                </div>
              </div>
            </Card>

            {/* まとめ */}
            <Card className="p-8 mb-8 border-blue-200 bg-blue-50 dark:bg-blue-950 dark:border-blue-800">
              <h2 className="text-2xl font-bold text-blue-900 dark:text-blue-100 mb-4">まとめ</h2>
              <div className="space-y-3 text-sm text-blue-800 dark:text-blue-200">
                <p>
                  このコンテンツでは、Spring Validationを使用した入力値検証の方法を学びました。
                </p>
                <p>
                  <strong>重要なポイント：</strong>
                </p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>@Validアノテーションでバリデーションを有効化</li>
                  <li>BindingResultでエラー情報を取得</li>
                  <li>標準アノテーション（@NotBlank、@Email等）で一般的な検証を実装</li>
                  <li>カスタムアノテーションで独自の検証ロジックを実装</li>
                  <li>Thymeleafでエラーメッセージを表示</li>
                  <li>Bootstrapで見た目を整える</li>
                </ul>
              </div>
            </Card>

            {/* ナビゲーションボタン */}
            <div className="flex gap-4 mt-8">
              <Button variant="outline" onClick={() => navigate("/learning/2")} className="flex-1">
                学習ページに戻る
              </Button>
              <Button onClick={() => navigate("/spring-security-exercise")} className="flex-1">
                次のレッスンへ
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
                  <p>約90分</p>
                </div>
                <div>
                  <p className="font-semibold text-foreground mb-2">学習トピック</p>
                  <ul className="list-disc list-inside space-y-1">
                    <li>Validationアノテーション</li>
                    <li>BindingResult</li>
                    <li>カスタムバリデーション</li>
                    <li>エラーメッセージ表示</li>
                    <li>Bootstrap統合</li>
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
