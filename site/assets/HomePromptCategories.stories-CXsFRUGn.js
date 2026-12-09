import{j as c,i as h}from"./iframe-DDT88iIZ.js";import{A as g}from"./AppModeProvider-CUdi95fM.js";import{H as w}from"./HomePromptCategories-C9RSEIS0.js";import{P as x}from"./home-prompt-categories-DKQYHK70.js";import"./preload-helper-PPVm8Dsz.js";import"./use-app-mode-CDfyjYR5.js";import"./numeric-defaults-CmUSL4q5.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./Text-D30-bsrj.js";import"./details-badge-jQn4jEQI.js";import"./chevron-right-BJWjYYkC.js";import"./createLucideIcon-B_Xo-fA6.js";import"./chunk-WWGJGFF6-CEQw-wsI.js";import"./badge-yShnA-dk.js";import"./index-B8k91cqS.js";import"./x-B-C3j_jb.js";import"./Typography-BXbguylP.js";import"./tooltip-UphIJVGX.js";/* empty css                 */import"./overlay-anchored-Un2xEz8L.js";import"./slot-D-6aZ4Gq.js";import"./useRender-DcwzUVpo.js";import"./useRenderElement-BZiJ8cBy.js";import"./TooltipProvider-B0fCc_sk.js";import"./ReactStore-BdYFZJ6w.js";import"./index-CFm10fmk.js";import"./index-DdJjd34m.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-C_VyUy3l.js";import"./useIsoLayoutEffect-BU4kciyt.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-BKCQigt7.js";import"./with-selector-D2y06o5l.js";import"./FloatingRootStore-DU60aK0p.js";import"./useOpenChangeComplete-CbykOToQ.js";import"./useAnimationFrame-BSQ1FKdA.js";import"./useOnMount-C_tVLBcM.js";import"./useTimeout-BP45pN49.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-BU6wEtgA.js";import"./store-rzJJ-zvm.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-BKVIEiJz.js";import"./useBaseUiId-Dc3HFIRV.js";import"./safePolygon-8yYSJDdc.js";import"./useFocus-BfV9h6GZ.js";import"./usePopupHandleStore-CxgbYVcW.js";import"./FloatingPortalLite-B9m4p6tN.js";import"./usePositioner-BnYpP8vq.js";import"./DirectionContext-B45wjjnR.js";import"./as-child-button-Bd6kmnlM.js";import"./overlay-events-D--LJ9Zh.js";/* empty css                            */import"./PopoverPopup-B4qCbkgW.js";import"./useButton-BTHJ9Uqz.js";import"./useTriggerFocusGuards-C5CJv6lC.js";import"./useOpenInteractionType-CWhb5Her.js";import"./useValueChanged-C4LJ5bvt.js";import"./inertValue-C1MPw_ao.js";import"./useTriggerSwitchTransition-F2ao2Qcc.js";import"./useAnchoredPopupScrollLock-B5Af92DO.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-DVxIzyOh.js";import"./PreviewCardPopup-DPkf5pho.js";import"./use-group-length-B7TmCtNa.js";import"./dropdown-menu-InU32OBV.js";import"./menu-rmBDPXZD.js";import"./DirectionProvider-BCOSK0fd.js";import"./MenuList-BLwkICHk.js";import"./MenuSubmenuTrigger-BEPaFXS8.js";import"./useControlled-C14UIdF2.js";import"./useCompositeListItem-DNu-MNZd.js";import"./CompositeList-C1bHAtFv.js";import"./getHighlightReason-DgxEk1P-.js";import"./useTypeahead-Dt1k_1pC.js";import"./getPseudoElementBounds-DWT1dNZ0.js";import"./serializeValue-B8e3iXO-.js";import"./CompositeItem-B1y1w9hv.js";import"./useCompositeItem-CWpI0KEm.js";import"./filter-Csv_fQeu.js";import"./stringifyLocale-BMPUsiav.js";import"./Separator-JtdI0ZL-.js";import"./input-DZfu37L6.js";import"./field-presentation-CQSu5EO-.js";/* empty css                    */import"./circle-O1y2tQWR.js";import"./check-BUeY7m5_.js";import"./useTranslation-pLC5H-Io.js";import"./arrow-up-right-CuF56Ymi.js";import"./plus-DJ5yHxi_.js";import"./sparkles-CKV1MVn3.js";import"./scale-BrDDC_dG.js";const{expect:o,fn:l,userEvent:d,within:b}=__STORYBOOK_MODULE_TEST__,co={title:"Product examples/Home/Prompt categories",component:w,args:{onPick:l(),onHover:l()},decorators:[a=>c.jsx(g,{value:"existing",children:c.jsx(a,{})})]},r={play:async({canvasElement:a})=>{const p=b(a),n=h.getFixedT(null,"home");async function u(t){const y=n(`promptCategories.${t.id}.label`),f=n(`promptCategories.${t.id}.sub`),i=await p.findByRole("button",{name:e=>e.startsWith(y)&&e.includes(f),expanded:!1}),m=i.querySelector(".pf-home-category-icon"),s={name:e=>e.startsWith(t.prompts[0].text)};await o(m).toHaveClass(`pf-home-category-${t.id}-icon`),await d.click(i),await o(i).toHaveAttribute("aria-expanded","true"),await o(m).toHaveClass("pf-home-category-icon-selected"),await o(await p.findByRole("button",s)).toBeVisible(),await d.click(i),await o(i).toHaveAttribute("aria-expanded","false"),await o(m).toHaveClass(`pf-home-category-${t.id}-icon`),await o(p.queryByRole("button",s)).toBeNull()}for(const t of x)await u(t)}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
