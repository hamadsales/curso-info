# Aplicativo Android — Curso Info

O Curso Info é um aplicativo independente. A Trusted Web Activity abre:

`https://hamadsales.github.io/curso-info/`

Identidade Android exclusiva: `io.github.hamadsales.cursoinfo`. Não reutilize o pacote, a chave privada, o APK ou os vínculos digitais do aplicativo das leis.

## Chave de assinatura

A chave privada é própria do Curso Info e não fica neste repositório.

1. Coloque `curso-info-assinatura.jks` em `%USERPROFILE%\\.android\\` no Windows (ou `~/.android/` no Linux/macOS).
2. Coloque `curso-info-assinatura.properties` na mesma pasta, com:
   ```properties
   senha=SENHA_FORNECIDA_SEPARADAMENTE
   apelido=curso-info
   ```
3. O caminho padrão do arquivo JKS é `~/.android/curso-info-assinatura.jks`. Se usar outro local, acrescente `arquivo=C:/caminho/para/curso-info-assinatura.jks` ou defina `CURSO_INFO_ASSINATURA` para apontar para outro arquivo de propriedades.

Nunca versione a chave nem o arquivo de propriedades preenchido. O `.gitignore` exclui `*.jks` e `*assinatura.properties`.

## Compilar uma versão assinada

Requisitos: Android SDK 36, Java 17 e a chave privada guardada localmente.

Dentro da pasta `android/`, rode:

```bash
sh gradlew assembleRelease
```

O APK gerado será específico do Curso Info. Antes de publicá-lo, atualize `src/data/apk.ts`, coloque o arquivo em `public/baixar/curso-info.apk` e altere `disponivel` para `true`.

## Trusted Web Activity

O vínculo digital é publicado em:

`https://hamadsales.github.io/.well-known/assetlinks.json`

O arquivo precisa manter a associação antiga e acrescentar a identidade do Curso Info. Se a chave de assinatura for substituída, sua impressão digital SHA-256 também precisará ser atualizada nesse arquivo.
