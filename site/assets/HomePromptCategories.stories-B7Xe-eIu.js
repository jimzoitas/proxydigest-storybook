import{j as c,i as h}from"./iframe-CwKsx64y.js";import{A as g}from"./AppModeProvider-rbaHz9ZV.js";import{H as w}from"./HomePromptCategories-DE6nd0m5.js";import{P as x}from"./home-prompt-categories-Dw6U5dM7.js";import"./preload-helper-PPVm8Dsz.js";import"./use-app-mode-BFBz06z6.js";import"./numeric-defaults-CmUSL4q5.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./Text-3KX727uX.js";import"./details-badge-CojlmSvE.js";import"./chevron-right-wrLNWyA7.js";import"./createLucideIcon-s4YglMKd.js";import"./chunk-WWGJGFF6-DDJDfUHv.js";import"./badge-C4sTlNWh.js";import"./index-B8k91cqS.js";import"./x-D-C83bcH.js";import"./Typography-DoWoJkNH.js";import"./tooltip-AFYNtbf4.js";/* empty css                 */import"./overlay-anchored-CJAR4mIg.js";import"./slot-_hv4aKZj.js";import"./useRender-Cr-6g2QJ.js";import"./useRenderElement-Bstbozfz.js";import"./TooltipProvider-DgrUl3Z8.js";import"./ReactStore-DE7lhNKd.js";import"./index-DedrH4ys.js";import"./index-C1DJuw5w.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-D0Ntihjt.js";import"./useIsoLayoutEffect-KSVoQ7Kp.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-ppQT70Lx.js";import"./with-selector-DkI5xee5.js";import"./FloatingRootStore-BhjqHnbV.js";import"./useOpenChangeComplete-CZmcr7RL.js";import"./useAnimationFrame-CCIiBDtn.js";import"./useOnMount-Ba2wL_GR.js";import"./useTimeout-U5-re5ej.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-DNM4X1Rg.js";import"./store-DkYLJM4R.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-9myIEZ3J.js";import"./useBaseUiId-B8OyEu17.js";import"./safePolygon-CoKJXpFj.js";import"./useFocus-B4IxmGdy.js";import"./usePopupHandleStore-CGcG_KNQ.js";import"./FloatingPortalLite-BMNYaj3g.js";import"./usePositioner-DdprKFAL.js";import"./DirectionContext-4vBecbXd.js";import"./as-child-button-Br02My1H.js";import"./overlay-events-YGUuXG6V.js";/* empty css                            */import"./PopoverPopup-DMDK50zG.js";import"./useButton-BmKKevu_.js";import"./useTriggerFocusGuards-DzSTh5PB.js";import"./useOpenInteractionType-C4nMd2u9.js";import"./useValueChanged-BScBcr0b.js";import"./inertValue-NbM98Bag.js";import"./useTriggerSwitchTransition-Bx6gtYb8.js";import"./useAnchoredPopupScrollLock-CsPPKWOu.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-CZxB5moY.js";import"./PreviewCardPopup-CJHrD1L0.js";import"./use-group-length-Bb7x8bvs.js";import"./dropdown-menu-Y-XsYO3H.js";import"./menu-DPvym8h4.js";import"./DirectionProvider-388AHv5a.js";import"./MenuList-BG46fEQ2.js";import"./MenuSubmenuTrigger-COT-2eEi.js";import"./useControlled-DwiUVWnC.js";import"./useCompositeListItem-BEEWtzb8.js";import"./CompositeList-BRqZAfeD.js";import"./getHighlightReason-megbozFx.js";import"./useTypeahead-Oh85WKPC.js";import"./getPseudoElementBounds-NdN3_z6J.js";import"./serializeValue-B8e3iXO-.js";import"./CompositeItem-eDDNOJ6U.js";import"./useCompositeItem-B-pLPksn.js";import"./filter-rXooe40L.js";import"./stringifyLocale-BMPUsiav.js";import"./Separator-CHxv492y.js";import"./input-BjHDKQf9.js";import"./field-presentation-BICPtlOi.js";/* empty css                    */import"./circle-FOjWOnTr.js";import"./check-aCS0YYeY.js";import"./useTranslation-C0HfLu0C.js";import"./arrow-up-right-l82twhGW.js";import"./plus-BgPFfqUa.js";import"./sparkles-1Ug0xXJS.js";import"./scale-BKexVfog.js";const{expect:o,fn:l,userEvent:d,within:b}=__STORYBOOK_MODULE_TEST__,co={title:"Product examples/Home/Prompt categories",component:w,args:{onPick:l(),onHover:l()},decorators:[a=>c.jsx(g,{value:"existing",children:c.jsx(a,{})})]},r={play:async({canvasElement:a})=>{const p=b(a),n=h.getFixedT(null,"home");async function u(t){const y=n(`promptCategories.${t.id}.label`),f=n(`promptCategories.${t.id}.sub`),i=await p.findByRole("button",{name:e=>e.startsWith(y)&&e.includes(f),expanded:!1}),m=i.querySelector(".pf-home-category-icon"),s={name:e=>e.startsWith(t.prompts[0].text)};await o(m).toHaveClass(`pf-home-category-${t.id}-icon`),await d.click(i),await o(i).toHaveAttribute("aria-expanded","true"),await o(m).toHaveClass("pf-home-category-icon-selected"),await o(await p.findByRole("button",s)).toBeVisible(),await d.click(i),await o(i).toHaveAttribute("aria-expanded","false"),await o(m).toHaveClass(`pf-home-category-${t.id}-icon`),await o(p.queryByRole("button",s)).toBeNull()}for(const t of x)await u(t)}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const t = i18n.getFixedT(null, "home");
    async function checkDisclosure(category: PromptCategory) {
      const label = t(\`promptCategories.\${category.id}.label\`);
      const description = t(\`promptCategories.\${category.id}.sub\`);
      const card = await canvas.findByRole("button", {
        name: name => name.startsWith(label) && name.includes(description),
        expanded: false
      });
      const iconTile = card.querySelector(".pf-home-category-icon");
      const firstPrompt = {
        name: (name: string) => name.startsWith(category.prompts[0].text)
      };
      await expect(iconTile).toHaveClass(\`pf-home-category-\${category.id}-icon\`);
      await userEvent.click(card);
      await expect(card).toHaveAttribute("aria-expanded", "true");
      await expect(iconTile).toHaveClass("pf-home-category-icon-selected");
      await expect(await canvas.findByRole("button", firstPrompt)).toBeVisible();
      await userEvent.click(card);
      await expect(card).toHaveAttribute("aria-expanded", "false");
      await expect(iconTile).toHaveClass(\`pf-home-category-\${category.id}-icon\`);
      await expect(canvas.queryByRole("button", firstPrompt)).toBeNull();
    }
    for (const category of PROMPT_CATEGORIES) {
      // The inline panel is shared by the three disclosure buttons.
      // eslint-disable-next-line no-await-in-loop
      await checkDisclosure(category);
    }
  }
}`,...r.parameters?.docs?.source},description:{story:"Use the theme toolbar to compare the card, icon tile and description in each scheme.",...r.parameters?.docs?.description}}};const lo=["CategoryCards"];export{r as CategoryCards,lo as __namedExportsOrder,co as default};
