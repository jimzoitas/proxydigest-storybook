import{j as c,i as h}from"./iframe-BHTM7ICb.js";import{A as g}from"./AppModeProvider-Ds-lieLd.js";import{H as w}from"./HomePromptCategories-DOBw8Tlp.js";import{P as x}from"./home-prompt-categories-Cvu83V4L.js";import"./preload-helper-PPVm8Dsz.js";import"./use-app-mode-1PIG8Efx.js";import"./numeric-defaults-CmUSL4q5.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./Text-bzZ3Gkjq.js";import"./details-badge-BuUWbDjj.js";import"./chevron-right-LC-KugJw.js";import"./createLucideIcon-Dyjsqi2X.js";import"./chunk-WWGJGFF6-DFZBomnI.js";import"./badge-DrXenU64.js";import"./index-B8k91cqS.js";import"./x-C3CR4xBS.js";import"./Typography-Bg_vu8oA.js";import"./tooltip-WGuxIHTM.js";/* empty css                 */import"./overlay-anchored-D-MTUNCS.js";import"./slot-Cvjo6Gf2.js";import"./useRender-UUjKcALz.js";import"./useRenderElement-DAc_evNv.js";import"./TooltipProvider-D6HmEtde.js";import"./ReactStore-j6EUT8N4.js";import"./index-c-KpwwTE.js";import"./index-BHnBPLL_.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-rs4Ho6Q4.js";import"./useIsoLayoutEffect-DWYTXfjy.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-BNECF3LD.js";import"./with-selector-B-uzoqSb.js";import"./FloatingRootStore-BZS18lq2.js";import"./useOpenChangeComplete-BakFGN74.js";import"./useAnimationFrame-BWFXTg9O.js";import"./useOnMount-D8dnaa7J.js";import"./useTimeout-DTNTl38g.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-gFK3WbZy.js";import"./store-Da_0VK7u.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-CRQZ4rPz.js";import"./useBaseUiId-DWTfcxuz.js";import"./safePolygon-Bn5ZXwCl.js";import"./useFocus-BghVD749.js";import"./usePopupHandleStore-B8Si4Gct.js";import"./FloatingPortalLite-C0ZzjZWB.js";import"./usePositioner-2TKNVUWI.js";import"./DirectionContext-Byd0PSVg.js";import"./as-child-button-Bv5fGdme.js";import"./overlay-events-BoFjlnqK.js";/* empty css                            */import"./PopoverPopup-BegDvYIe.js";import"./useButton-DE3X1SSh.js";import"./useTriggerFocusGuards-DHGTsR0y.js";import"./useOpenInteractionType-BE8N5s9f.js";import"./useValueChanged-BumPvHZR.js";import"./inertValue-1sdK9tIp.js";import"./useTriggerSwitchTransition-XPU3Ei6Z.js";import"./useAnchoredPopupScrollLock-CfO053qD.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-BIeCjaT1.js";import"./PreviewCardPopup-dezlBl7u.js";import"./use-group-length-DBSHiot9.js";import"./dropdown-menu-BJwVGoAo.js";import"./menu-CI9Tdog9.js";import"./DirectionProvider-DiLC_Zp4.js";import"./MenuList-CwMlpP0m.js";import"./MenuSubmenuTrigger-D5tzsV3-.js";import"./useControlled-dj2KPXxi.js";import"./useCompositeListItem-D0Rckanr.js";import"./CompositeList-COyUQlrE.js";import"./getHighlightReason-BTXwdn-y.js";import"./useTypeahead-CiKsBydQ.js";import"./getPseudoElementBounds-BGRzW9gH.js";import"./serializeValue-B8e3iXO-.js";import"./CompositeItem-BAoYv-GH.js";import"./useCompositeItem-DcFfIAhm.js";import"./filter-B44PwRyy.js";import"./stringifyLocale-BMPUsiav.js";import"./Separator-BVg8terN.js";import"./input-2mv95s7g.js";import"./field-presentation-TYreh_wH.js";/* empty css                    */import"./circle-sWoRAExo.js";import"./check-L2wSXasQ.js";import"./useTranslation-DyFCJ5W1.js";import"./arrow-up-right-BiRLyp6b.js";import"./plus-DRjf5MrM.js";import"./sparkles-DXdAvAhC.js";import"./scale-CeZp9ev8.js";const{expect:o,fn:l,userEvent:d,within:b}=__STORYBOOK_MODULE_TEST__,co={title:"Product examples/Home/Prompt categories",component:w,args:{onPick:l(),onHover:l()},decorators:[a=>c.jsx(g,{value:"existing",children:c.jsx(a,{})})]},r={play:async({canvasElement:a})=>{const p=b(a),n=h.getFixedT(null,"home");async function u(t){const y=n(`promptCategories.${t.id}.label`),f=n(`promptCategories.${t.id}.sub`),i=await p.findByRole("button",{name:e=>e.startsWith(y)&&e.includes(f),expanded:!1}),m=i.querySelector(".pf-home-category-icon"),s={name:e=>e.startsWith(t.prompts[0].text)};await o(m).toHaveClass(`pf-home-category-${t.id}-icon`),await d.click(i),await o(i).toHaveAttribute("aria-expanded","true"),await o(m).toHaveClass("pf-home-category-icon-selected"),await o(await p.findByRole("button",s)).toBeVisible(),await d.click(i),await o(i).toHaveAttribute("aria-expanded","false"),await o(m).toHaveClass(`pf-home-category-${t.id}-icon`),await o(p.queryByRole("button",s)).toBeNull()}for(const t of x)await u(t)}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
