import{j as c,i as h}from"./iframe-D3pIidsu.js";import{A as g}from"./AppModeProvider-D2F4_qnu.js";import{H as w}from"./HomePromptCategories-CbJO1Fxu.js";import{P as x}from"./home-prompt-categories-Dxv9fcUI.js";import"./preload-helper-PPVm8Dsz.js";import"./use-app-mode-4uZQwN-3.js";import"./numeric-defaults-CEb0hA8-.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./Text-Tr7drqeF.js";import"./ListItem-BmRIZOKq.js";import"./chevron-right-iADw00Mk.js";import"./createLucideIcon-I5Bt1XBP.js";import"./chunk-WWGJGFF6-DttV7h9G.js";/* empty css                      */import"./badge-CsJE-ZJw.js";import"./index-B8k91cqS.js";import"./x-ASgunnQh.js";import"./Typography-CGC5By5x.js";import"./tooltip-k1e7uxVn.js";/* empty css                 */import"./overlay-anchored-gjjT3V-t.js";import"./slot-DNXUOYhi.js";import"./useRender-KrWdzQwH.js";import"./useRenderElement-BvM6FtnP.js";import"./TooltipProvider-c75YCsZk.js";import"./ReactStore-Bit35Lzj.js";import"./index-BTRuPAwt.js";import"./index-C47OQs3e.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-ChcS7rda.js";import"./useIsoLayoutEffect-Df5ZU16Z.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-tAmYmQso.js";import"./with-selector-BbsTUqys.js";import"./FloatingRootStore-BNdwPbyW.js";import"./useOpenChangeComplete-DXbFiLUa.js";import"./useAnimationFrame-0aJsgPJ2.js";import"./useOnMount-B-Y30Gqm.js";import"./useTimeout-tlnq5QSv.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-D_bPRChf.js";import"./store-ymxBurwk.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-KBKeBDVy.js";import"./useBaseUiId-DJFmhM5g.js";import"./safePolygon-BPffhyW_.js";import"./useFocus-DbIkiuxd.js";import"./usePopupHandleStore-DzOc4F9l.js";import"./FloatingPortalLite-C4EFydJQ.js";import"./usePositioner-BpnMWLA4.js";import"./DirectionContext-CK7Y1UEa.js";import"./as-child-button-zwmtprxj.js";import"./overlay-events-DDM41l3m.js";/* empty css                            */import"./PopoverPopup-TIlAoveY.js";import"./useButton-C5blknwS.js";import"./useTriggerFocusGuards-DtNvbKeR.js";import"./useOpenInteractionType-CoqEDSmK.js";import"./useValueChanged-ChjeA-Va.js";import"./inertValue-Cv1ZIFWW.js";import"./useTriggerSwitchTransition-BWlY7EYr.js";import"./useAnchoredPopupScrollLock-t0FESje1.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-Dr3hjLiJ.js";import"./PreviewCardPopup-D1JcKpL7.js";import"./use-group-length-DhWdBc_C.js";import"./dropdown-menu-D_JoPUq5.js";import"./menu-CVsKew8N.js";import"./DirectionProvider-DasP82Td.js";import"./MenuList-D56w7dDP.js";import"./MenuSubmenuTrigger-DMTgiGsc.js";import"./useControlled-b7R0k2is.js";import"./useCompositeListItem-DEC_uWyG.js";import"./CompositeList-Cs43YqIk.js";import"./getHighlightReason-CJmbaRVM.js";import"./useTypeahead-BJUS3eG4.js";import"./getPseudoElementBounds-DVWTeY0c.js";import"./serializeValue-B8e3iXO-.js";import"./CompositeItem-4XIdPNvQ.js";import"./useCompositeItem-sLD0Sts_.js";import"./filter-DcMo6niG.js";import"./stringifyLocale-BMPUsiav.js";import"./Separator-CQ6GQnCw.js";import"./input-BoYwta12.js";import"./field-presentation-DpmZzs7k.js";/* empty css                    */import"./circle-Dzz7AP57.js";import"./check-C8trVWtI.js";import"./useTranslation-eQM67akj.js";import"./arrow-up-right-C2GqcDl8.js";import"./plus-DC9T6XI0.js";import"./sparkles-puOj7X_X.js";import"./scale-DfWAwvFx.js";const{expect:o,fn:l,userEvent:d,within:b}=__STORYBOOK_MODULE_TEST__,lo={title:"Product examples/Home/Prompt categories",component:w,args:{onPick:l(),onHover:l()},decorators:[a=>c.jsx(g,{value:"existing",children:c.jsx(a,{})})]},r={play:async({canvasElement:a})=>{const p=b(a),n=h.getFixedT(null,"home");async function u(t){const y=n(`promptCategories.${t.id}.label`),f=n(`promptCategories.${t.id}.sub`),i=await p.findByRole("button",{name:e=>e.startsWith(y)&&e.includes(f),expanded:!1}),m=i.querySelector(".pf-home-category-icon"),s={name:e=>e.startsWith(t.prompts[0].text)};await o(m).toHaveClass(`pf-home-category-${t.id}-icon`),await d.click(i),await o(i).toHaveAttribute("aria-expanded","true"),await o(m).toHaveClass("pf-home-category-icon-selected"),await o(await p.findByRole("button",s)).toBeVisible(),await d.click(i),await o(i).toHaveAttribute("aria-expanded","false"),await o(m).toHaveClass(`pf-home-category-${t.id}-icon`),await o(p.queryByRole("button",s)).toBeNull()}for(const t of x)await u(t)}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
}`,...r.parameters?.docs?.source},description:{story:"Use the theme toolbar to compare the card, icon tile and description in each scheme.",...r.parameters?.docs?.description}}};const uo=["CategoryCards"];export{r as CategoryCards,uo as __namedExportsOrder,lo as default};
