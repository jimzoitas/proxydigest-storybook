import{j as c,i as h}from"./iframe-CZds3Nmi.js";import{A as g}from"./AppModeProvider-DES12CAi.js";import{H as w}from"./HomePromptCategories-D150hqrL.js";import{P as x}from"./home-prompt-categories-BLsMZh8B.js";import"./preload-helper-PPVm8Dsz.js";import"./use-app-mode-DiA-Oak3.js";import"./numeric-defaults-CEb0hA8-.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./Text-DA1wN-Lu.js";import"./ListItem-BbBjjn4l.js";import"./chevron-right-DO_TKwxx.js";import"./createLucideIcon-CVhTqvCJ.js";import"./chunk-WWGJGFF6-hwtoaO0x.js";/* empty css                      */import"./badge-CJN5SKAL.js";import"./index-B8k91cqS.js";import"./x-DUdrxZxA.js";import"./Typography-526lBi2T.js";import"./tooltip-C7fpq0Ob.js";/* empty css                 */import"./overlay-anchored-JvoeBjdK.js";import"./slot-CVsUtpYh.js";import"./useRender-DtLzkPl8.js";import"./useRenderElement-Jiz1Mf5I.js";import"./TooltipProvider-B-pXZmnD.js";import"./ReactStore-BVywXH8U.js";import"./index-Yx03HwZS.js";import"./index-7gctNrpS.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-BFZUuxTB.js";import"./useIsoLayoutEffect-BhTIgTBg.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-BbsqaKwS.js";import"./with-selector-DTTVwsTJ.js";import"./FloatingRootStore-Coc4uIp-.js";import"./useOpenChangeComplete-mJ9JcUhe.js";import"./useAnimationFrame-C_qjIHVs.js";import"./useOnMount-CbgvP3Rv.js";import"./useTimeout-CLF3jNTG.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-BQz3z_De.js";import"./store-icwAWSKJ.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-DzSGV2oH.js";import"./useBaseUiId-ZC-g1mXn.js";import"./safePolygon-Bi-XJJUp.js";import"./useFocus-Dg05HE8u.js";import"./usePopupHandleStore-CLtmOETF.js";import"./FloatingPortalLite-Z4J61CRh.js";import"./usePositioner-DnyrscyJ.js";import"./DirectionContext-DQuLeaxx.js";import"./as-child-button-j1dxN0Ln.js";import"./overlay-events-BIJsuPrO.js";/* empty css                            */import"./PopoverPopup-DDsKR7_a.js";import"./useButton-y_CIMUVP.js";import"./useTriggerFocusGuards-CuSGCOr2.js";import"./useOpenInteractionType-2BepROVC.js";import"./useValueChanged-Bvi2gPdp.js";import"./inertValue-BHuO2a7w.js";import"./useTriggerSwitchTransition-CDIF7Z9J.js";import"./useAnchoredPopupScrollLock-B3AXuoSD.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-C761ChHx.js";import"./PreviewCardPopup-BLBJLh7b.js";import"./use-group-length-ClqFqFmJ.js";import"./dropdown-menu-BPGUvzNs.js";import"./menu-Dhmi-6bA.js";import"./DirectionProvider-Bzqx-Q-w.js";import"./MenuList-CZZxRNHZ.js";import"./MenuSubmenuTrigger-CB_d3niX.js";import"./useControlled-DV7XlJyX.js";import"./useCompositeListItem-Dj_0uO-x.js";import"./CompositeList-DRBvFZvJ.js";import"./getHighlightReason-B7zaC92z.js";import"./useTypeahead-DUeuViup.js";import"./getPseudoElementBounds-BteHYa_q.js";import"./serializeValue-B8e3iXO-.js";import"./CompositeItem-34UDzA59.js";import"./useCompositeItem-CIynQEw3.js";import"./filter-5RrbnUSC.js";import"./stringifyLocale-BMPUsiav.js";import"./Separator-B_A8LOs7.js";import"./input-DXJawMdb.js";import"./field-presentation-CAs9JLuu.js";/* empty css                    */import"./circle-BZW8JOpk.js";import"./check-rb3aQ8fh.js";import"./useTranslation-nIrfXbQD.js";import"./arrow-up-right-CrGzd0fK.js";import"./plus-ZKMQ01gw.js";import"./sparkles-DV-dCsin.js";import"./scale-CMzQWCg8.js";const{expect:o,fn:l,userEvent:d,within:b}=__STORYBOOK_MODULE_TEST__,lo={title:"Product examples/Home/Prompt categories",component:w,args:{onPick:l(),onHover:l()},decorators:[a=>c.jsx(g,{value:"existing",children:c.jsx(a,{})})]},r={play:async({canvasElement:a})=>{const p=b(a),n=h.getFixedT(null,"home");async function u(t){const y=n(`promptCategories.${t.id}.label`),f=n(`promptCategories.${t.id}.sub`),i=await p.findByRole("button",{name:e=>e.startsWith(y)&&e.includes(f),expanded:!1}),m=i.querySelector(".pf-home-category-icon"),s={name:e=>e.startsWith(t.prompts[0].text)};await o(m).toHaveClass(`pf-home-category-${t.id}-icon`),await d.click(i),await o(i).toHaveAttribute("aria-expanded","true"),await o(m).toHaveClass("pf-home-category-icon-selected"),await o(await p.findByRole("button",s)).toBeVisible(),await d.click(i),await o(i).toHaveAttribute("aria-expanded","false"),await o(m).toHaveClass(`pf-home-category-${t.id}-icon`),await o(p.queryByRole("button",s)).toBeNull()}for(const t of x)await u(t)}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
