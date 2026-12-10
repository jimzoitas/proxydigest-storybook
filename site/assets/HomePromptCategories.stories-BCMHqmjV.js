import{j as c,i as h}from"./iframe-5IYIHtNU.js";import{A as g}from"./AppModeProvider-CHBcSLqm.js";import{H as w}from"./HomePromptCategories-Be4_7jez.js";import{P as x}from"./home-prompt-categories-Camep_AU.js";import"./preload-helper-PPVm8Dsz.js";import"./use-app-mode-DKKu5G6D.js";import"./numeric-defaults-CEb0hA8-.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./Text-DGhddBx-.js";import"./ListItem-4OTaXWaM.js";import"./chevron-right-DMe1tKh_.js";import"./createLucideIcon-t7kCE7r_.js";import"./chunk-WWGJGFF6-BgHpiCf2.js";/* empty css                      */import"./badge-BGq5n4xw.js";import"./index-B8k91cqS.js";import"./x-D-u_1Q_a.js";import"./Typography-BqtFAFIX.js";import"./tooltip-BJ9tQr-5.js";/* empty css                 */import"./overlay-anchored-p5lP2tfx.js";import"./slot-DaCJbMgb.js";import"./useRender-AcY_QFhU.js";import"./useRenderElement-C-dllOPF.js";import"./TooltipProvider-DhVhMRi3.js";import"./ReactStore-CfoSCCcH.js";import"./index-BXbg8b4M.js";import"./index-Vpo3tMQB.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-EkVY7cXm.js";import"./useIsoLayoutEffect-CX8mjKUd.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-D3cncxMi.js";import"./with-selector-Dvjg9qvS.js";import"./FloatingRootStore-D_Rm1To1.js";import"./useOpenChangeComplete-D9EMEy8Y.js";import"./useAnimationFrame-QpD_WMCt.js";import"./useOnMount-BTNjBBHR.js";import"./useTimeout-eEcWc5Tu.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-CV_rUu7j.js";import"./store-CnHKYqFE.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-7m00vDeO.js";import"./useBaseUiId-Bv8Qdtrh.js";import"./safePolygon-B_XUb4fj.js";import"./useFocus-B2NdjEDA.js";import"./usePopupHandleStore-DK5uOq25.js";import"./FloatingPortalLite-oKHfZ1Kk.js";import"./usePositioner-CGuB5EDq.js";import"./DirectionContext-CxSFyTcA.js";import"./as-child-button-BesUrLVe.js";import"./overlay-events-CfBfE_sY.js";/* empty css                            */import"./PopoverPopup-C-jKPXk3.js";import"./useButton-DOJY57Jv.js";import"./useTriggerFocusGuards-BKAQJSSD.js";import"./useOpenInteractionType-CIXqar07.js";import"./useValueChanged-DMSoerqt.js";import"./inertValue-CskU5aEM.js";import"./useTriggerSwitchTransition-Bu9X7aY5.js";import"./useAnchoredPopupScrollLock-Ds8hvZAS.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-YBRMCMbK.js";import"./PreviewCardPopup-DX2fWEnN.js";import"./use-group-length-JX_19Woy.js";import"./dropdown-menu-CrWb7gzp.js";import"./menu-C4XclS4e.js";import"./DirectionProvider-B3G6pvzY.js";import"./MenuList-BNAzXqp2.js";import"./MenuSubmenuTrigger-WMeErRFw.js";import"./useControlled-CmBIKPYi.js";import"./useCompositeListItem-Cktf4lbL.js";import"./CompositeList-DH-t8RDt.js";import"./getHighlightReason-CbsUNVv-.js";import"./useTypeahead-DsKcqCY2.js";import"./getPseudoElementBounds-3eSYRkH6.js";import"./serializeValue-B8e3iXO-.js";import"./CompositeItem-DXFSwgwY.js";import"./useCompositeItem-DGcGcDxX.js";import"./filter-y-8UaeCC.js";import"./stringifyLocale-BMPUsiav.js";import"./Separator-JNVeee0U.js";import"./input-CTaOYsS7.js";import"./field-presentation-D7nLcugj.js";/* empty css                    */import"./circle-zvHmp1GL.js";import"./check-CaXQ6y1x.js";import"./useTranslation-DFyiy7od.js";import"./arrow-up-right-xKZLoL9a.js";import"./plus-DSEl-j8w.js";import"./sparkles-Cl-IneA3.js";import"./scale-B_BjfhEa.js";const{expect:o,fn:l,userEvent:d,within:b}=__STORYBOOK_MODULE_TEST__,lo={title:"Product examples/Home/Prompt categories",component:w,args:{onPick:l(),onHover:l()},decorators:[a=>c.jsx(g,{value:"existing",children:c.jsx(a,{})})]},r={play:async({canvasElement:a})=>{const p=b(a),n=h.getFixedT(null,"home");async function u(t){const y=n(`promptCategories.${t.id}.label`),f=n(`promptCategories.${t.id}.sub`),i=await p.findByRole("button",{name:e=>e.startsWith(y)&&e.includes(f),expanded:!1}),m=i.querySelector(".pf-home-category-icon"),s={name:e=>e.startsWith(t.prompts[0].text)};await o(m).toHaveClass(`pf-home-category-${t.id}-icon`),await d.click(i),await o(i).toHaveAttribute("aria-expanded","true"),await o(m).toHaveClass("pf-home-category-icon-selected"),await o(await p.findByRole("button",s)).toBeVisible(),await d.click(i),await o(i).toHaveAttribute("aria-expanded","false"),await o(m).toHaveClass(`pf-home-category-${t.id}-icon`),await o(p.queryByRole("button",s)).toBeNull()}for(const t of x)await u(t)}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
