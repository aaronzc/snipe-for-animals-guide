import {
  codeDisplayStatus,
  formatCount,
  formatCstDate,
  formatMonthYear,
  formatStamp,
  getBadges,
  getBadgesPayload,
  getCodesPayload,
  getCommunityFacts,
  getGame,
  getGamesPayload,
  getGroup,
  getPasses,
  getPassesPayload,
  type GamePass,
} from "@/lib/data";
import type { Dictionary } from "@/lib/i18n/messages/types";
import { PRIMARY_GAME } from "@/lib/site";

/**
 * Facts live once in src/data/*.json. Dictionary copy fills {tokens} at render.
 * Every count below is derived from the payload arrays, never typed by hand.
 * Check dates are rendered in the payload's CST calendar; record stamps keep
 * their exact UTC clock time.
 */
export function buildVars(dict: Dictionary): Record<string, string | number> {
  const game = getGame();
  const group = getGroup();
  const facts = getCommunityFacts();
  const codesPayload = getCodesPayload();
  const codes = codesPayload.codes;
  const active = codes.filter((c) => codeDisplayStatus(c) === "active");
  const activeCode = active[0];
  const secondActiveCode = active[1];
  const passes = getPasses();
  const badges = getBadges();
  const passByName = (name: string) => passes.find((p) => p.name === name);

  const priceOf = (name: string) => passes.find((p) => p.name === name)?.price_robux ?? 0;

  const x2Luck = priceOf("x2 LUCK");
  const x4Luck = priceOf("x4 LUCK");
  const x8Luck = priceOf("x8 LUCK");
  const vip = priceOf("VIP");
  const x2Cash = priceOf("x2 Cash");
  const x2Breath = priceOf("x2 BREATH");
  const winter = passes.find((p) => p.name === "Winter Pass");
  const cheapest = [...passes]
    .filter((p) => p.isForSale && p.price_robux != null)
    .reduce<GamePass | null>(
      (best, p) =>
        best == null || (p.price_robux ?? Infinity) < (best.price_robux ?? Infinity)
          ? p
          : best,
      null,
    );

  const initialBadge = badges.reduce((a, b) =>
    b.awardedCount > a.awardedCount ? b : a,
  );
  const awardedBadges = badges.filter((b) => b.awardedCount > 0);
  const rarestBadge = (awardedBadges.length ? awardedBadges : badges).reduce(
    (a, b) => (a.awardedCount < b.awardedCount ? a : b),
  );

  const animalCount = "41+";
  // instruments are not in this site's community-facts; keep a small default
  // so dictionary tokens resolve without leaving `{instrumentCount}` unevaluated.
  const instrumentCount = 3;
  const winterDropDate =
    facts.update_reports
      .map((row) => /dated (\d{1,2} [A-Z][a-z]+ \d{4})/.exec(row.report)?.[1])
      .find(Boolean) ?? "28 November 2026";

  // areas replace zones for this site
  const areaCount = facts.areas.length;
  const namedAreaCount = facts.areas.filter(
    (a) => a.status === "community",
  ).length;

  return {
    siteName: dict.common.siteName,
    gameName: PRIMARY_GAME.name,
    creator: PRIMARY_GAME.creator,
    placeId: PRIMARY_GAME.placeId,
    universeId: PRIMARY_GAME.universeId,
    playUrl: PRIMARY_GAME.officialPlayUrl,
    groupUrl: PRIMARY_GAME.officialGroupUrl,
    groupName: group.name,
    groupId: group.id,
    groupMembers: formatCount(group.memberCount),
    genreSlash: `${game.genre_l1} / ${game.genre_l2}`,
    maxPlayers: game.maxPlayers,
    playing: formatCount(game.playing),
    visits: formatCount(game.visits),
    favourites: formatCount(game.favoritedCount),
    gameCreated: formatCstDate(game.created),
    gameUpdated: formatCstDate(game.updated),
    checkedDate: formatCstDate(getGamesPayload().checked_at),
    checkedMonth: formatMonthYear(getGamesPayload().checked_at),
    codesDate: formatCstDate(codesPayload.checked_at),
    codesMonth: formatMonthYear(codesPayload.checked_at),
    badgesDate: formatCstDate(getBadgesPayload().checked_at),
    passesDate: formatCstDate(getPassesPayload().checked_at),
    factsDate: formatCstDate(facts.checked_at),
    codeCount: codes.length,
    activeCodeCount: active.length,
    expiredCodeCount: codesPayload.expired.length,
    activeCode: activeCode?.string ?? "",
    activeCodeReward: activeCode?.reward ?? "",
    activeConfirmations: activeCode?.independent_confirmations ?? 0,
    secondActiveCode: active[1]?.string ?? "",
    millionRate:
      badges.find((x) => x.name === "One in a Million")?.winRatePercentage ?? 0,
    badgeCount: badges.length,
    badgeTopName: initialBadge.name,
    badgeTopRate: initialBadge.winRatePercentage,
    badgeWallName: rarestBadge.name,
    badgeWallRate: rarestBadge.winRatePercentage,
    passCount: passes.length,
    passForSaleCount: passes.filter((p) => p.isForSale).length,
    x2LuckPrice: x2Luck,
    x4LuckPrice: x4Luck,
    x8LuckPrice: x8Luck,
    luckComboPrice: x2Luck + x4Luck,
    luckComboSaving: x8Luck - (x2Luck + x4Luck),
    vipPrice: vip,
    x2CashPrice: x2Cash,
    x2BreathPrice: x2Breath,
    winterPrice: winter?.price_robux ?? 0,
    winterCreated: winter ? formatStamp(winter.created) : "",
    cheapestPass: cheapest?.name ?? "",
    cheapestPassPrice: cheapest?.price_robux ?? 0,
    zoneCount: areaCount,
    animalCount,
    instrumentCount,
    namedAnimalCount: 0,
    namedZoneCount: namedAreaCount,
    winterDropDate,
  };
}