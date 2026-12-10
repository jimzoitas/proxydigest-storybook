import{j as c,i as h}from"./iframe-V06HJdK_.js";import{A as g}from"./AppModeProvider-BuQnwUcw.js";import{H as w}from"./HomePromptCategories-Dsfa6qxz.js";import{P as x}from"./home-prompt-categories-Dpni8V9I.js";import"./preload-helper-PPVm8Dsz.js";import"./use-app-mode-jBW9O6hF.js";import"./numeric-defaults-CEb0hA8-.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./Text-4T2dHbjn.js";import"./ListItem-BOLmhsY1.js";import"./chevron-right-w_fC4V5i.js";import"./createLucideIcon-DPWUeVTS.js";import"./chunk-WWGJGFF6-1tr4ESQs.js";/* empty css                      */import"./badge-DDhREDkg.js";import"./index-B8k91cqS.js";import"./x-DmWMbhe0.js";import"./Typography-BbZVK5t8.js";import"./tooltip-CL_NaC1o.js";/* empty css                 */import"./overlay-anchored-BrlfKpvK.js";import"./slot-m27eK3Lc.js";import"./useRender-DpbXPDyf.js";import"./useRenderElement-BlP6vld-.js";import"./TooltipProvider-Cg-_o9UF.js";import"./ReactStore-WgN2Loua.js";import"./index-CWz8S3mx.js";import"./index-AWjvUj55.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-DIkCOB6o.js";import"./useIsoLayoutEffect-t8Dv-PTp.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-ZzMua6RU.js";import"./with-selector-C746CyUb.js";import"./FloatingRootStore-D8VLIvXn.js";import"./useOpenChangeComplete-BnjwVmJV.js";import"./useAnimationFrame-CR9wg-Qk.js";import"./useOnMount-DZvbq-zy.js";import"./useTimeout-kkpHo-pI.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-BU44-aeI.js";import"./store-INJir0Sv.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-BlcKJec_.js";import"./useBaseUiId-BZcoGFV5.js";import"./safePolygon-BX8t9mb0.js";import"./useFocus-qMpfn2x1.js";import"./usePopupHandleStore-CzVtlqgG.js";import"./FloatingPortalLite-BpzuB1Bb.js";import"./usePositioner-D3ENuDqn.js";import"./DirectionContext-BpjKQnTz.js";import"./as-child-button-DdHU4-JR.js";import"./overlay-events-Iqq70ZQI.js";/* empty css                            */import"./PopoverPopup-CBAgA5Lw.js";import"./useButton-ERvNOMVz.js";import"./useTriggerFocusGuards-BQU602pF.js";import"./useOpenInteractionType-DgLQXPun.js";import"./useValueChanged-B5GCCfOF.js";import"./inertValue-CXa8bl6j.js";import"./useTriggerSwitchTransition-WK0n2IrX.js";import"./useAnchoredPopupScrollLock-Cv6ubFhc.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-mB8MryDl.js";import"./PreviewCardPopup-tIwAQ1B3.js";import"./use-group-length-CjK5oS9b.js";import"./dropdown-menu-CPxF-uU6.js";import"./menu-Bl1C5sCk.js";import"./DirectionProvider-REnvxmQk.js";import"./MenuList-BLRYIeRp.js";import"./MenuSubmenuTrigger-CTvjBZqL.js";import"./useControlled-BqTcfynJ.js";import"./useCompositeListItem-D6F3lAW1.js";import"./CompositeList-CyiqzRqj.js";import"./getHighlightReason-B74aZdwB.js";import"./useTypeahead-DzkNk3xo.js";import"./getPseudoElementBounds-V7rT5XYu.js";import"./serializeValue-B8e3iXO-.js";import"./CompositeItem-4lo_kP6U.js";import"./useCompositeItem-CeH9A0gY.js";import"./filter-CgU-OcNU.js";import"./stringifyLocale-BMPUsiav.js";import"./Separator--pOhNLkx.js";import"./input-CbKl5uqA.js";import"./field-presentation-BdLGSRdB.js";/* empty css                    */import"./circle-5UTtmCem.js";import"./check-CutJiDhM.js";import"./useTranslation-Co8rytab.js";import"./arrow-up-right-DNtt_JMO.js";import"./plus-P1-NRBe0.js";import"./sparkles-BdT9QYjU.js";import"./scale-zT2Waeua.js";const{expect:o,fn:l,userEvent:d,within:b}=__STORYBOOK_MODULE_TEST__,lo={title:"Product examples/Home/Prompt categories",component:w,args:{onPick:l(),onHover:l()},decorators:[a=>c.jsx(g,{value:"existing",children:c.jsx(a,{})})]},r={play:async({canvasElement:a})=>{const p=b(a),n=h.getFixedT(null,"home");async function u(t){const y=n(`promptCategories.${t.id}.label`),f=n(`promptCategories.${t.id}.sub`),i=await p.findByRole("button",{name:e=>e.startsWith(y)&&e.includes(f),expanded:!1}),m=i.querySelector(".pf-home-category-icon"),s={name:e=>e.startsWith(t.prompts[0].text)};await o(m).toHaveClass(`pf-home-category-${t.id}-icon`),await d.click(i),await o(i).toHaveAttribute("aria-expanded","true"),await o(m).toHaveClass("pf-home-category-icon-selected"),await o(await p.findByRole("button",s)).toBeVisible(),await d.click(i),await o(i).toHaveAttribute("aria-expanded","false"),await o(m).toHaveClass(`pf-home-category-${t.id}-icon`),await o(p.queryByRole("button",s)).toBeNull()}for(const t of x)await u(t)}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
