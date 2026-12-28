<div align="center">
  <h3>mcpe-shield</h3>
</div>
<div align="center">
  <a href="https://mcpe-shield-ui.cosmicpe.dev"><img src="https://img.shields.io/badge/Demo_site-mcpe&hyphen;shield&hyphen;ui.cosmicpe.dev-blue" alt="License"/></a>
  <a href="https://github.com/Cosmoverse/mcpe-shield/blob/master/LICENSE"><img src="https://img.shields.io/github/license/Cosmoverse/mcpe-shield?v=3" alt="License"/></a>
</div>
<p align="center">
  Shields.io-compatible badges for your Minecraft: Bedrock Edition server.
</p>


## Usage

Point Shields.io at `badge.cosmicpe.dev`, tell it which NetherNet server to query over HTTPS, and boom: tidy little status badge for your README, website, or server list.

```md
![Server status](https://img.shields.io/endpoint?url=https://badge.cosmicpe.dev/<host>[:<https-port>])
```

Example:

```md
![Cannon](https://img.shields.io/endpoint?url=https://badge.cosmicpe.dev/cannon.cosmicpe.me)
```
![Cannon](https://img.shields.io/endpoint?url=https://badge.cosmicpe.dev/cannon.cosmicpe.me)


That gives you a badge with the server name and the Minecraft version. An intuitive badge builder is available at https://mcpe-shield-ui.cosmicpe.dev.

## Custom badges

The full badge path looks like this:

```txt
https://badge.cosmicpe.dev/<target>-<colour>-<label>-<message>-<offline-label>-<offline-message>
```

| Bit | What it does | Default |
| --- | --- | --- |
| `<target>` | NetherNet HTTPS host, like `play.example.net` (optional port, default 443) | Required |
| `<colour>` | Shields.io colour, like `blue`, `green`, `yellow`, or `ff69b4` | `brightgreen` |
| `<label>` | Left side of the badge | Server name |
| `<message>` | Right side of the badge | `v<version>` |
| `<offline-label>` | Left side when the server cannot be reached | Target address |
| `<offline-message>` | Right side when the server cannot be reached | `offline` |

Leave a bit empty if you want the default. For example, this keeps the default colour but changes the label:

```md
![Demo server](https://img.shields.io/endpoint?url=https://badge.cosmicpe.dev/cannon.cosmicpe.me--Demo%2520server)
```
![Demo server](https://img.shields.io/endpoint?url=https://badge.cosmicpe.dev/cannon.cosmicpe.me--Demo%2520server)

The endpoint uses `-` to separate fields. Encode literal hyphens as `%2D` in the endpoint URL (the builder does this for you).

## Placeholders

You can drop live server values into the label or message by wrapping a field name in single quotes:

```md
![Players](https://img.shields.io/endpoint?url=https://badge.cosmicpe.dev/cannon.cosmicpe.me-blue-Cannon%2520Planet-'players'%252F'maxPlayers'%2520players)
```
![Players](https://img.shields.io/endpoint?url=https://badge.cosmicpe.dev/cannon.cosmicpe.me-blue-Cannon%2520Planet-'players'%252F'maxPlayers'%2520players)

Available fields:

| Placeholder | Meaning |
| --- | --- |
| `'dataVersion'` | NetherNet data version |
| `'name'` | Server name, with Minecraft colour codes stripped |
| `'protocol'` | Protocol number |
| `'version'` | Minecraft version |
| `'level'` | Level name |
| `'players'` | Current player count |
| `'maxPlayers'` | Max player count |
| `'gameType'` | Game type |
| `'editor'` | Editor mode |
| `'hardcore'` | Hardcore mode |
| `'onlineAuth'` | Online authentication |
| `'selfSignedAuth'` | Self-signed authentication |
| `'nonce'` | Join response nonce |
| `'transportLayer'` | Transport layer |
| `'connection'` | Connection type |

The server must expose its NetherNet join information at `https://<host>/v1/join`.

## Examples

Version and player count:

![](https://img.shields.io/endpoint?url=https://badge.cosmicpe.dev/cannon.cosmicpe.me--Cannon%2520Planet-v'version'%2520('players'%252F'maxPlayers'))

```md
![Version and players](https://img.shields.io/endpoint?url=https://badge.cosmicpe.dev/cannon.cosmicpe.me--Cannon%2520Planet-v'version'%2520('players'%252F'maxPlayers'))
```

Blue badge with a custom label:

![](https://img.shields.io/endpoint?url=https://badge.cosmicpe.dev/cannon.cosmicpe.me-blue-cannon.cosmicpe.me-v'version')

```md
![Blue version badge](https://img.shields.io/endpoint?url=https://badge.cosmicpe.dev/cannon.cosmicpe.me-blue-cannon.cosmicpe.me-v'version')
```

Offline fallback:

![](https://img.shields.io/endpoint?url=https://badge.cosmicpe.dev/offline.invalid----Demo%2520server)

```md
![Offline fallback](https://img.shields.io/endpoint?url=https://badge.cosmicpe.dev/offline.invalid----Demo%2520server)
```

## URL encoding

Because the badge URL is passed inside another URL, spaces and symbols need encoding. Use `%2520` for a space in labels/messages. If in doubt, paste your finished badge endpoint into a URL encoder once, then put that encoded value after `?url=`.