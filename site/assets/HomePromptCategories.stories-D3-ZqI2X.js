import{j as c,i as h}from"./iframe-CdpVN9wH.js";import{A as g}from"./AppModeProvider-BRJpdy5I.js";import{H as w}from"./HomePromptCategories-DHny91X3.js";import{P as x}from"./home-prompt-categories-CB6SGqS1.js";import"./preload-helper-PPVm8Dsz.js";import"./use-app-mode-CrX8IYR_.js";import"./numeric-defaults-CEb0hA8-.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./Text-Bi1l4V2w.js";import"./ListItem-1MJ3Sd_A.js";import"./chevron-right-B0XogbEV.js";import"./createLucideIcon-Bx4kiNr9.js";import"./chunk-WWGJGFF6-COGBJmCd.js";/* empty css                      */import"./badge-GGS-hY3f.js";import"./index-B8k91cqS.js";import"./x-BhcWQb1K.js";import"./Typography-cE8A4gBk.js";import"./tooltip-DfIGnCyU.js";/* empty css                 */import"./overlay-anchored-rfsaiIe4.js";import"./slot-BR2Y4127.js";import"./useRender-D9vzExTY.js";import"./useRenderElement-DBh3SJYf.js";import"./TooltipProvider-CPnZ5CCh.js";import"./ReactStore-CQ2Sutuq.js";import"./index-JkNnwkWU.js";import"./index-xvxIdIPZ.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-DttQ9hEZ.js";import"./useIsoLayoutEffect-BtsMIpbh.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-uOuTYgPb.js";import"./with-selector-pwXqxR0h.js";import"./FloatingRootStore-Bu9MN2yG.js";import"./useOpenChangeComplete-Dte5zK-w.js";import"./useAnimationFrame-B1dn9ajy.js";import"./useOnMount-wFzcsaiJ.js";import"./useTimeout-C1EDdKq2.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-DHSE8NxT.js";import"./store-Cr95grbr.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-BSIW5xxb.js";import"./useBaseUiId-C5fFcxg3.js";import"./safePolygon-DWwbCXne.js";import"./useFocus-NaxlxxIK.js";import"./usePopupHandleStore-DYxiH2o4.js";import"./FloatingPortalLite-LNUAdHXG.js";import"./usePositioner-w21v98PR.js";import"./DirectionContext-HpO7snNv.js";import"./as-child-button-wm3voJ7D.js";import"./overlay-events-Ku8BozZk.js";/* empty css                            */import"./PopoverPopup-CgrF81to.js";import"./useButton-Z0J-omoZ.js";import"./useTriggerFocusGuards-BNuFX2M0.js";import"./useOpenInteractionType-DUm0Ygqz.js";import"./useValueChanged-Cz6Ylfos.js";import"./inertValue-DnvTc3gj.js";import"./useTriggerSwitchTransition-D_ljWNSg.js";import"./useAnchoredPopupScrollLock-OzKVSOcJ.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-kEBoZwxY.js";import"./PreviewCardPopup-Drj3UAmw.js";import"./use-group-length-RyObVpr4.js";import"./dropdown-menu-7G_83VUI.js";import"./menu-ChNVzB4B.js";import"./DirectionProvider-BiXagK2z.js";import"./MenuList-CpdBblM8.js";import"./MenuSubmenuTrigger-DEnAjZT7.js";import"./useControlled-CEKJdWer.js";import"./useCompositeListItem-BVsp4Fzc.js";import"./CompositeList-aa20UpiI.js";import"./getHighlightReason-DT7O9axY.js";import"./useTypeahead-C9fR0n-R.js";import"./getPseudoElementBounds-z0GpxId6.js";import"./serializeValue-B8e3iXO-.js";import"./CompositeItem-Bww5R-BZ.js";import"./useCompositeItem-dAgTLKyW.js";import"./filter-Bz18f7UV.js";import"./stringifyLocale-BMPUsiav.js";import"./Separator-DzZhVNid.js";import"./input-BPc5-rZ4.js";import"./field-presentation-Bm2kWgyi.js";/* empty css                    */import"./circle-CytnvUG3.js";import"./check-Dy5TuOf6.js";import"./useTranslation-DcHzkT0v.js";import"./arrow-up-right-D3YZH0mg.js";import"./plus-_nE0T2XM.js";import"./sparkles-Dpzk8ril.js";import"./scale-CYn5p6A0.js";const{expect:o,fn:l,userEvent:d,within:b}=__STORYBOOK_MODULE_TEST__,lo={title:"Product examples/Home/Prompt categories",component:w,args:{onPick:l(),onHover:l()},decorators:[a=>c.jsx(g,{value:"existing",children:c.jsx(a,{})})]},r={play:async({canvasElement:a})=>{const p=b(a),n=h.getFixedT(null,"home");async function u(t){const y=n(`promptCategories.${t.id}.label`),f=n(`promptCategories.${t.id}.sub`),i=await p.findByRole("button",{name:e=>e.startsWith(y)&&e.includes(f),expanded:!1}),m=i.querySelector(".pf-home-category-icon"),s={name:e=>e.startsWith(t.prompts[0].text)};await o(m).toHaveClass(`pf-home-category-${t.id}-icon`),await d.click(i),await o(i).toHaveAttribute("aria-expanded","true"),await o(m).toHaveClass("pf-home-category-icon-selected"),await o(await p.findByRole("button",s)).toBeVisible(),await d.click(i),await o(i).toHaveAttribute("aria-expanded","false"),await o(m).toHaveClass(`pf-home-category-${t.id}-icon`),await o(p.queryByRole("button",s)).toBeNull()}for(const t of x)await u(t)}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
