import{j as c,i as h}from"./iframe-CfKBnCUd.js";import{A as g}from"./AppModeProvider-Bc_5OK0Z.js";import{H as w}from"./HomePromptCategories-BM-4Lt-g.js";import{P as x}from"./home-prompt-categories-RcgIHoSt.js";import"./preload-helper-PPVm8Dsz.js";import"./use-app-mode-CNUV8rcz.js";import"./numeric-defaults-CmUSL4q5.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./Text-CLoh6Blk.js";import"./details-badge-QuGn8ggR.js";import"./chevron-right-CqKLGPpC.js";import"./createLucideIcon-CshIKdXh.js";import"./chunk-WWGJGFF6-7sBDhkyz.js";import"./badge-CpD8M-0o.js";import"./index-B8k91cqS.js";import"./x-BCo7f3c7.js";import"./Typography-BVYONtmL.js";import"./tooltip-D1T5_EYK.js";/* empty css                 */import"./overlay-anchored-D4q4B3NF.js";import"./slot-DNusnqAx.js";import"./useRender-DMd5YUHM.js";import"./useRenderElement-Dmrbhuur.js";import"./TooltipProvider-CtmHUHec.js";import"./ReactStore-DQ6uVMVH.js";import"./index-DUJ6hegu.js";import"./index-CGR0KIYx.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-DSiXyT6r.js";import"./useIsoLayoutEffect-BglMdVdz.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-BOwTw7pb.js";import"./with-selector-DSY6396l.js";import"./FloatingRootStore-DsE4WGBW.js";import"./useOpenChangeComplete-BojOYX_D.js";import"./useAnimationFrame-C-xyWkvy.js";import"./useOnMount-DtaYkCmB.js";import"./useTimeout-C5NVk_HA.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-tPLCSNkN.js";import"./store-D4wyFsu9.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-DhMwZSuy.js";import"./useBaseUiId-BiWTZ0sb.js";import"./safePolygon-E1fGsQy2.js";import"./useFocus-BgOUS6ej.js";import"./usePopupHandleStore-B00NbtTL.js";import"./FloatingPortalLite-D6I1jRrr.js";import"./usePositioner-9fPbnh5E.js";import"./DirectionContext-kyJDBViA.js";import"./as-child-button-CRQTXkfH.js";import"./overlay-events-HAtPEPXs.js";/* empty css                            */import"./PopoverPopup-BmDXCwrl.js";import"./useButton-BAU3lwms.js";import"./useTriggerFocusGuards-DiFVs4Hn.js";import"./useOpenInteractionType-DsiEx0sn.js";import"./useValueChanged-PTVN_jcE.js";import"./inertValue-DysnPYIo.js";import"./useTriggerSwitchTransition-DtEeM4lj.js";import"./useAnchoredPopupScrollLock-CMa3NISR.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-BV7xBPcd.js";import"./PreviewCardPopup-WEyuBj3o.js";import"./use-group-length-cqh620CS.js";import"./dropdown-menu-tHXP2EN-.js";import"./menu-2dy2zraO.js";import"./DirectionProvider-Cu7JBVbm.js";import"./MenuList-Duux0EAT.js";import"./MenuSubmenuTrigger-DUCkeMEO.js";import"./useControlled-BCAwVKx8.js";import"./useCompositeListItem-x6AQpEg3.js";import"./CompositeList-4X1oIyy1.js";import"./getHighlightReason-D-774ehD.js";import"./useTypeahead-D7d3s3dZ.js";import"./getPseudoElementBounds-BYwuGmpq.js";import"./serializeValue-B8e3iXO-.js";import"./CompositeItem-B90Tiwf9.js";import"./useCompositeItem-Dbyf6oOH.js";import"./filter-C0Uv_dSo.js";import"./stringifyLocale-BMPUsiav.js";import"./Separator-Ce8iWL-h.js";import"./input-LYTlHWRv.js";import"./field-presentation-DjA5NLWA.js";/* empty css                    */import"./circle-DIVD13K9.js";import"./check-CRLqy4Yb.js";import"./useTranslation-OgPsB4CM.js";import"./arrow-up-right-CxNo-TfT.js";import"./plus-evljsMjN.js";import"./sparkles-C2X8x4Qa.js";import"./scale-CaJKP35y.js";const{expect:o,fn:l,userEvent:d,within:b}=__STORYBOOK_MODULE_TEST__,co={title:"Product examples/Home/Prompt categories",component:w,args:{onPick:l(),onHover:l()},decorators:[a=>c.jsx(g,{value:"existing",children:c.jsx(a,{})})]},r={play:async({canvasElement:a})=>{const p=b(a),n=h.getFixedT(null,"home");async function u(t){const y=n(`promptCategories.${t.id}.label`),f=n(`promptCategories.${t.id}.sub`),i=await p.findByRole("button",{name:e=>e.startsWith(y)&&e.includes(f),expanded:!1}),m=i.querySelector(".pf-home-category-icon"),s={name:e=>e.startsWith(t.prompts[0].text)};await o(m).toHaveClass(`pf-home-category-${t.id}-icon`),await d.click(i),await o(i).toHaveAttribute("aria-expanded","true"),await o(m).toHaveClass("pf-home-category-icon-selected"),await o(await p.findByRole("button",s)).toBeVisible(),await d.click(i),await o(i).toHaveAttribute("aria-expanded","false"),await o(m).toHaveClass(`pf-home-category-${t.id}-icon`),await o(p.queryByRole("button",s)).toBeNull()}for(const t of x)await u(t)}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
