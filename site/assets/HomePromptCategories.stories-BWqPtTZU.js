import{j as c,i as h}from"./iframe-BhKa0GNu.js";import{A as g}from"./AppModeProvider-C3kgzBf6.js";import{H as w}from"./HomePromptCategories-CA-uoSw6.js";import{P as x}from"./home-prompt-categories-BDsY0RB-.js";import"./preload-helper-PPVm8Dsz.js";import"./use-app-mode-D9yHa7xm.js";import"./numeric-defaults-CmUSL4q5.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./Text-B--1z3HR.js";import"./details-badge-DEHtcGoJ.js";import"./chevron-right-K_fsY3TJ.js";import"./createLucideIcon-BwX9JT-m.js";import"./chunk-WWGJGFF6-Cq4vYcXU.js";import"./badge-Bk4RdeFp.js";import"./index-B8k91cqS.js";import"./x-Cw9JGsau.js";import"./Typography-Depn2gGK.js";import"./tooltip-CLJs9ydg.js";/* empty css                 */import"./overlay-anchored-qXnlpAbX.js";import"./slot-DyRs1ZqT.js";import"./useRender-Chyj5-Zg.js";import"./useRenderElement-5fdFf-l4.js";import"./TooltipProvider-D0wq_3jc.js";import"./ReactStore-CvHCnpj9.js";import"./index-C_3Wkv_i.js";import"./index-CcSskDXK.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-Bz69Grpi.js";import"./useIsoLayoutEffect-DvAeRvgl.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-C9FsSXtY.js";import"./with-selector-D76mLH9U.js";import"./FloatingRootStore-DVe5wp24.js";import"./useOpenChangeComplete-kuUdN9_i.js";import"./useAnimationFrame-DV8Kk6ex.js";import"./useOnMount-D93ZSx1R.js";import"./useTimeout-B3EjDRAO.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-CCL0Hog4.js";import"./store-bwDXshci.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-bi8NAT9g.js";import"./useBaseUiId-B7Zp4TeC.js";import"./safePolygon-CI3AlAMh.js";import"./useFocus-BzZKnyfm.js";import"./usePopupHandleStore-CMLcGYGM.js";import"./FloatingPortalLite-DYJBHt_4.js";import"./usePositioner-B8huDF1S.js";import"./DirectionContext-C78ilktf.js";import"./as-child-button-BZQvHMl5.js";import"./overlay-events-BrflWSSd.js";/* empty css                            */import"./PopoverPopup-Db_cX5ib.js";import"./useButton-DZ6D0Hct.js";import"./useTriggerFocusGuards-I49Xb1d5.js";import"./useOpenInteractionType-C-5wci9n.js";import"./useValueChanged-B-hL8IzN.js";import"./inertValue-yPW4rS82.js";import"./useTriggerSwitchTransition-DPVWoFH5.js";import"./useAnchoredPopupScrollLock-Csf58eBv.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-CeNmQ-Iq.js";import"./PreviewCardPopup-D_xPwHWe.js";import"./use-group-length-DlMqwaOj.js";import"./dropdown-menu-CLdNtA3k.js";import"./menu-BHEI1Iyq.js";import"./DirectionProvider-BN2WO0a_.js";import"./MenuList-CV_lbjqy.js";import"./MenuSubmenuTrigger-CDW-jujM.js";import"./useControlled-C8_DKq76.js";import"./useCompositeListItem-Cyra49Vd.js";import"./CompositeList-D2CI37_2.js";import"./getHighlightReason-C3g38VFI.js";import"./useTypeahead-BRJuX0zg.js";import"./getPseudoElementBounds-D-7FyfSy.js";import"./serializeValue-B8e3iXO-.js";import"./CompositeItem-DBPjHSaG.js";import"./useCompositeItem-BfzzEvL3.js";import"./filter-D1MnoS2z.js";import"./stringifyLocale-BMPUsiav.js";import"./Separator-DJPIagJx.js";import"./input--Qw4xwV8.js";import"./field-presentation-a1sHe1b6.js";/* empty css                    */import"./circle-DsZDmW76.js";import"./check-Dhc74TfD.js";import"./useTranslation-ClvjTTwI.js";import"./arrow-up-right-D-vD3VMQ.js";import"./plus-DPuo8bDJ.js";import"./sparkles-C5qw0Ezh.js";import"./scale-DQH8ShJw.js";const{expect:o,fn:l,userEvent:d,within:b}=__STORYBOOK_MODULE_TEST__,co={title:"Product examples/Home/Prompt categories",component:w,args:{onPick:l(),onHover:l()},decorators:[a=>c.jsx(g,{value:"existing",children:c.jsx(a,{})})]},r={play:async({canvasElement:a})=>{const p=b(a),n=h.getFixedT(null,"home");async function u(t){const y=n(`promptCategories.${t.id}.label`),f=n(`promptCategories.${t.id}.sub`),i=await p.findByRole("button",{name:e=>e.startsWith(y)&&e.includes(f),expanded:!1}),m=i.querySelector(".pf-home-category-icon"),s={name:e=>e.startsWith(t.prompts[0].text)};await o(m).toHaveClass(`pf-home-category-${t.id}-icon`),await d.click(i),await o(i).toHaveAttribute("aria-expanded","true"),await o(m).toHaveClass("pf-home-category-icon-selected"),await o(await p.findByRole("button",s)).toBeVisible(),await d.click(i),await o(i).toHaveAttribute("aria-expanded","false"),await o(m).toHaveClass(`pf-home-category-${t.id}-icon`),await o(p.queryByRole("button",s)).toBeNull()}for(const t of x)await u(t)}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
