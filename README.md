# [Ignite UI for Angular 10.2 新機能] IgxToggle onOpening, onClosing イベントのキャンセル

IgxToggle の表示と非表示を、イベントの中でキャンセルできることを示すサンプルです。

`igxToggle` ディレクティブの `opening` イベントと `closing` イベントの引数は `ToggleViewCancelableEventArgs` で、`cancel` に `true` を設定すると、表示または非表示を取り消せます。
旧版のイベント名は `onOpening` と `onClosing` でしたが、最新版では `opening` と `closing` に変わっています。
このサンプルのハンドラーでは、キャンセルの行をコメントにしてあります。コメントを外すと、キャンセルの動作を確認できます。

詳しい解説は、KB 記事「[[Ignite UI for Angular 10.2 新機能] IgxToggle onOpening, onClosing イベントのキャンセル](https://kb.jp.infragistics.com/?p=4590)」を参照してください。

## ポイント

- [src/app/home/home.html](src/app/home/home.html): `igxToggle` を付けた要素に、`(opening)` と `(closing)` のハンドラーを設定しています。
- [src/app/home/home.ts](src/app/home/home.ts): ボタンで `open()` と `close()` を呼び、各ハンドラーでキャンセルする場合の書き方を示しています。

## 実行方法

Node.js と npm が必要です。以下のコマンドで実行できます。

```powershell
npm ci
npm run dev
```

## ライセンス

このリポジトリは Unlicense で公開されています。詳細は [LICENSE](LICENSE) を参照してください。
