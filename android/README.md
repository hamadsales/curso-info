# Aplicativo Android — Curso Info

O Curso Info é um aplicativo independente. A Trusted Web Activity abre:

`https://hamadsales.github.io/curso-info/`

Identidade Android exclusiva: `io.github.hamadsales.cursoinfo`. Não reutilize o pacote, a chave privada, o APK ou os vínculos digitais do aplicativo das leis.

## Compilar uma versão assinada

Requisitos: Android SDK 36, Java 17 e a chave privada entregue separadamente ao proprietário do projeto.

1. Guarde `curso-info-assinatura.jks` fora deste repositório, de preferência em `~/.android/`.
2. Crie `~/.android/curso-info-assinatura.properties` com estas propriedades:

   ```properties
   arquivo=/caminho/absoluto/para/curso-info-assinatura.jks
   senha=COLE_A_SENHA_GUARDADA_SEPARADAMENTE
   apelido=curso-info
   ```

3. Se usar outro caminho para o arquivo de propriedades, defina `CURSO_INFO_ASSINATURA`.
4. Dentro de `android/`, rode `sh gradlew assembleRelease`.
5. O APK gerado será específico do Curso Info. Antes de publicá-lo, atualize `src/data/apk.ts`, coloque o arquivo em `public/baixar/curso-info.apk` e altere `disponivel` para `true`.

**Nunca envie a chave, a senha ou o arquivo de propriedades preenchido ao GitHub.** O `.gitignore` exclui arquivos de chave e propriedades de assinatura.

## Trusted Web Activity

O vínculo digital é publicado em:

`https://hamadsales.github.io/.well-known/assetlinks.json`

O arquivo mantém a associação antiga e acrescenta a identidade do Curso Info. Se a chave de assinatura for substituída, a impressão digital SHA-256 também precisará ser atualizada nesse arquivo.
