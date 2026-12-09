import{j as c,i as h}from"./iframe-B7ew1KqZ.js";import{A as g}from"./AppModeProvider-M5ZozU-Q.js";import{H as w}from"./HomePromptCategories-DtQteh8u.js";import{P as x}from"./home-prompt-categories-CagoQ6rp.js";import"./preload-helper-PPVm8Dsz.js";import"./use-app-mode-DUo6w0Ql.js";import"./numeric-defaults-CmUSL4q5.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./Text-D_yjrQ-a.js";import"./details-badge-C3Hdh2lo.js";import"./chevron-right-CI6zMaRW.js";import"./createLucideIcon-Ba4d2DuS.js";import"./chunk-WWGJGFF6-BTaFy7Eb.js";import"./badge-CdJvUHFn.js";import"./index-B8k91cqS.js";import"./x-DEYPxoLz.js";import"./Typography-BAXlrhUE.js";import"./tooltip-Dq8YUOKx.js";/* empty css                 */import"./overlay-anchored-BX9_E4re.js";import"./slot-Dn8icuH5.js";import"./useRender-BahDfjZA.js";import"./useRenderElement-D2uyA3TO.js";import"./TooltipProvider-By4ahqaY.js";import"./ReactStore-DpYD4_ve.js";import"./index-CC7gbseE.js";import"./index-BzsjNb5y.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-CIvHH7Kc.js";import"./useIsoLayoutEffect-DJwqI4J5.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-Cn1KG03w.js";import"./with-selector-C3QkLdGR.js";import"./FloatingRootStore-Cs2LH6li.js";import"./useOpenChangeComplete-KpC2y6E3.js";import"./useAnimationFrame-BEuQZfdZ.js";import"./useOnMount-DaL8K-Z9.js";import"./useTimeout-CfWdj98v.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-D0ou-Zz-.js";import"./store-CSM1eWxG.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-BQwSWYzE.js";import"./useBaseUiId-iw4CRLs5.js";import"./safePolygon-UTGOJ5b4.js";import"./useFocus-LvmSPLMz.js";import"./usePopupHandleStore-BiU2DMko.js";import"./FloatingPortalLite-B7slV6ZQ.js";import"./usePositioner-DenbNIYD.js";import"./DirectionContext-C5u2Ao2v.js";import"./as-child-button-B7vEOBK8.js";import"./overlay-events-DDuv0ecU.js";/* empty css                            */import"./PopoverPopup-CQQOlOLA.js";import"./useButton-pCuP0jwg.js";import"./useTriggerFocusGuards-aJ2Wfl3Z.js";import"./useOpenInteractionType-CvcVO_jK.js";import"./useValueChanged-D1_4qTeX.js";import"./inertValue-D66w4CZ3.js";import"./useTriggerSwitchTransition-BFb0bCWa.js";import"./useAnchoredPopupScrollLock-DEa911Hm.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-D7Al92qC.js";import"./PreviewCardPopup-CTUpFhxm.js";import"./use-group-length-CAIBN1-a.js";import"./dropdown-menu-BazTN4ck.js";import"./menu-hvcN0s-V.js";import"./DirectionProvider-BbmyXfym.js";import"./MenuList-DUu0h092.js";import"./MenuSubmenuTrigger-D4MJ-yo3.js";import"./useControlled-BLNAja8R.js";import"./useCompositeListItem-DNFoTaKJ.js";import"./CompositeList-CngaXiKR.js";import"./getHighlightReason-BE4PTSLn.js";import"./useTypeahead-CrL6DBQc.js";import"./getPseudoElementBounds-DyeLsp6D.js";import"./serializeValue-B8e3iXO-.js";import"./CompositeItem-DlCd3y3K.js";import"./useCompositeItem-DnMdcc7V.js";import"./filter-B3q9kvc3.js";import"./stringifyLocale-BMPUsiav.js";import"./Separator-CMqpGLPy.js";import"./input-Dtzqnnoe.js";import"./field-presentation-yXdeQccD.js";/* empty css                    */import"./circle-DGB-B4Ad.js";import"./check-aJuQxJlx.js";import"./useTranslation-BH-o3AoQ.js";import"./arrow-up-right-CyL3qRoK.js";import"./plus-DdVwZ1T-.js";import"./sparkles-B8d--lCF.js";import"./scale-CnGOdW8I.js";const{expect:o,fn:l,userEvent:d,within:b}=__STORYBOOK_MODULE_TEST__,co={title:"Product examples/Home/Prompt categories",component:w,args:{onPick:l(),onHover:l()},decorators:[a=>c.jsx(g,{value:"existing",children:c.jsx(a,{})})]},r={play:async({canvasElement:a})=>{const p=b(a),n=h.getFixedT(null,"home");async function u(t){const y=n(`promptCategories.${t.id}.label`),f=n(`promptCategories.${t.id}.sub`),i=await p.findByRole("button",{name:e=>e.startsWith(y)&&e.includes(f),expanded:!1}),m=i.querySelector(".pf-home-category-icon"),s={name:e=>e.startsWith(t.prompts[0].text)};await o(m).toHaveClass(`pf-home-category-${t.id}-icon`),await d.click(i),await o(i).toHaveAttribute("aria-expanded","true"),await o(m).toHaveClass("pf-home-category-icon-selected"),await o(await p.findByRole("button",s)).toBeVisible(),await d.click(i),await o(i).toHaveAttribute("aria-expanded","false"),await o(m).toHaveClass(`pf-home-category-${t.id}-icon`),await o(p.queryByRole("button",s)).toBeNull()}for(const t of x)await u(t)}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
