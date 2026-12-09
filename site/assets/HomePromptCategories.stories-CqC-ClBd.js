import{j as c,i as h}from"./iframe-B7IXMWwg.js";import{A as g}from"./AppModeProvider-BwGwwyRT.js";import{H as w}from"./HomePromptCategories-x_VhXDwT.js";import{P as x}from"./home-prompt-categories-cJnCQNcH.js";import"./preload-helper-PPVm8Dsz.js";import"./use-app-mode-UrMNGCT_.js";import"./numeric-defaults-CmUSL4q5.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./Text-DGzA7mzc.js";import"./details-badge-CXxzZjLQ.js";import"./chevron-right-BORiE7ak.js";import"./createLucideIcon-BasYUFmS.js";import"./chunk-WWGJGFF6-ekbNqRBL.js";import"./badge-CtOYZK_z.js";import"./index-B8k91cqS.js";import"./x-BrTvOrfR.js";import"./Typography-CkP2Mxe0.js";import"./tooltip-CLCqt0Xj.js";/* empty css                 */import"./overlay-anchored-Dmvq4kHd.js";import"./slot-CCPaPu1y.js";import"./useRender-CO_zsSq4.js";import"./useRenderElement-CqUEyVHp.js";import"./TooltipProvider-BYF_FbCe.js";import"./ReactStore-BeAJZISV.js";import"./index-Bq5H0S8f.js";import"./index-CMbNDnbA.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-DfEDQ4pH.js";import"./useIsoLayoutEffect-Dz4mrs7I.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-DDv5TfVw.js";import"./with-selector-CTXqf21p.js";import"./FloatingRootStore-tfsrM9_y.js";import"./useOpenChangeComplete-BA6poHOd.js";import"./useAnimationFrame-A0KrBL7n.js";import"./useOnMount-B6H1YElu.js";import"./useTimeout-mrhg2LMr.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-CCn15hfg.js";import"./store-B98-6tlw.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-CWQE_d3t.js";import"./useBaseUiId-CZXOX6yR.js";import"./safePolygon-ClMAk9t7.js";import"./useFocus-B4Uiz2DC.js";import"./usePopupHandleStore-CQCOiGMH.js";import"./FloatingPortalLite-B8bQKbM0.js";import"./usePositioner-B147A8Ii.js";import"./DirectionContext-Dc4Jy2Ff.js";import"./as-child-button-BMnh2rLI.js";import"./overlay-events-nx_zyjr6.js";/* empty css                            */import"./PopoverPopup-BXPt0MpT.js";import"./useButton-BjxGNfbt.js";import"./useTriggerFocusGuards-CQGYni5L.js";import"./useOpenInteractionType-BsRzFlAH.js";import"./useValueChanged-DgNTcbeq.js";import"./inertValue-C4lxd5IC.js";import"./useTriggerSwitchTransition-8Ro3kQvs.js";import"./useAnchoredPopupScrollLock-XDnOOSfx.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-DSsqTgBz.js";import"./PreviewCardPopup-D7NVAAOE.js";import"./use-group-length-DUwYE6aj.js";import"./dropdown-menu-BnrEGc8J.js";import"./menu-D_mPRCIK.js";import"./DirectionProvider-Bs7L9ykq.js";import"./MenuList-CoGn5CTn.js";import"./MenuSubmenuTrigger-CHlwiM9z.js";import"./useControlled-CZbdfj3R.js";import"./useCompositeListItem-Dlj0qHb9.js";import"./CompositeList-Wxg_CY4c.js";import"./getHighlightReason-1WICcWM0.js";import"./useTypeahead-BPmB1AeR.js";import"./getPseudoElementBounds-CPmFVMGq.js";import"./serializeValue-B8e3iXO-.js";import"./CompositeItem-CWpt5v7Z.js";import"./useCompositeItem-B_Uvmwea.js";import"./filter-CRUDjPqx.js";import"./stringifyLocale-BMPUsiav.js";import"./Separator-C6q-elzP.js";import"./input-lsynfASX.js";import"./field-presentation-CRR2ti7i.js";/* empty css                    */import"./circle-1N0kKWMQ.js";import"./check-qw--Dt8h.js";import"./useTranslation-CIkD-zo7.js";import"./arrow-up-right-kDwOZB9Y.js";import"./plus-BfZlfYly.js";import"./sparkles-CXnkY0f2.js";import"./scale-BJTrp1g8.js";const{expect:o,fn:l,userEvent:d,within:b}=__STORYBOOK_MODULE_TEST__,co={title:"Product examples/Home/Prompt categories",component:w,args:{onPick:l(),onHover:l()},decorators:[a=>c.jsx(g,{value:"existing",children:c.jsx(a,{})})]},r={play:async({canvasElement:a})=>{const p=b(a),n=h.getFixedT(null,"home");async function u(t){const y=n(`promptCategories.${t.id}.label`),f=n(`promptCategories.${t.id}.sub`),i=await p.findByRole("button",{name:e=>e.startsWith(y)&&e.includes(f),expanded:!1}),m=i.querySelector(".pf-home-category-icon"),s={name:e=>e.startsWith(t.prompts[0].text)};await o(m).toHaveClass(`pf-home-category-${t.id}-icon`),await d.click(i),await o(i).toHaveAttribute("aria-expanded","true"),await o(m).toHaveClass("pf-home-category-icon-selected"),await o(await p.findByRole("button",s)).toBeVisible(),await d.click(i),await o(i).toHaveAttribute("aria-expanded","false"),await o(m).toHaveClass(`pf-home-category-${t.id}-icon`),await o(p.queryByRole("button",s)).toBeNull()}for(const t of x)await u(t)}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
