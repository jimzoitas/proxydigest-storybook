import{j as c,i as h}from"./iframe-BUDaFdQ9.js";import{A as g}from"./AppModeProvider-1to_N2UN.js";import{H as w}from"./HomePromptCategories-DF1rPXHv.js";import{P as x}from"./home-prompt-categories-Cy3UXSsn.js";import"./preload-helper-PPVm8Dsz.js";import"./use-app-mode-DpxJSuXt.js";import"./numeric-defaults-CmUSL4q5.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./Text-UAoBYjlB.js";import"./details-badge-CYEFried.js";import"./chevron-right-0frfkhM7.js";import"./createLucideIcon-hX0SH0rq.js";import"./chunk-WWGJGFF6-C4eiJhg_.js";import"./badge-DkHtkvi5.js";import"./index-B8k91cqS.js";import"./x-CTaAtTan.js";import"./Typography-C2fQphel.js";import"./tooltip-C9nw5F6K.js";/* empty css                 */import"./overlay-anchored-CwvDgLWT.js";import"./slot-CGyEd-P5.js";import"./useRender-CwM6MYf9.js";import"./useRenderElement-Cjfvgsqw.js";import"./TooltipProvider-D4JVa9kp.js";import"./ReactStore-C-kVFQO4.js";import"./index-BvkMOXB4.js";import"./index-D3vewdwn.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-BXnykhF_.js";import"./useIsoLayoutEffect-DcSnwA-s.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-CPKFAday.js";import"./with-selector-DyP5kNBn.js";import"./FloatingRootStore-BYBzGxjs.js";import"./useOpenChangeComplete-RagWl_mZ.js";import"./useAnimationFrame-B7gpASwr.js";import"./useOnMount-Ce7taJXD.js";import"./useTimeout-BvA7dCdn.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-scHsS7mF.js";import"./store-CXvyP9Yz.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-DtFihlBQ.js";import"./useBaseUiId-BGg-IntV.js";import"./safePolygon-DJg6BQvo.js";import"./useFocus-DkymAfw3.js";import"./usePopupHandleStore-hfPTFmJt.js";import"./FloatingPortalLite-BoH-ft_-.js";import"./usePositioner-D7_Mcxsj.js";import"./DirectionContext-B3MjGDN7.js";import"./as-child-button-CK_zDycv.js";import"./overlay-events-CaGwGaKl.js";/* empty css                            */import"./PopoverPopup-VowD_vjg.js";import"./useButton-DVqP3gGh.js";import"./useTriggerFocusGuards-BHWIJxHs.js";import"./useOpenInteractionType-WH1NNcbU.js";import"./useValueChanged-BnT54ixY.js";import"./inertValue-BtABreOZ.js";import"./useTriggerSwitchTransition-Bcc9TCAI.js";import"./useAnchoredPopupScrollLock-ZY4-FU2c.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-CLj3OxlE.js";import"./PreviewCardPopup-Bvdhiva1.js";import"./use-group-length-Cv0swqMR.js";import"./dropdown-menu-C35Kvyju.js";import"./menu-CN2COtzA.js";import"./DirectionProvider-2cBUfzDY.js";import"./MenuList-CQ2xRcRh.js";import"./MenuSubmenuTrigger-zpsbOMDj.js";import"./useControlled-D2ra5VDJ.js";import"./useCompositeListItem-DMPwA4Y7.js";import"./CompositeList-DGkTLvTE.js";import"./getHighlightReason-CR-cvCAf.js";import"./useTypeahead-CTeYg5rb.js";import"./getPseudoElementBounds-CTXEx42v.js";import"./serializeValue-B8e3iXO-.js";import"./CompositeItem-Czgm2Fke.js";import"./useCompositeItem-DiY63_wV.js";import"./filter-DoZsCX4X.js";import"./stringifyLocale-BMPUsiav.js";import"./Separator-DbMYzm4o.js";import"./input-D29zS8xq.js";import"./field-presentation-IswuggBi.js";/* empty css                    */import"./circle-MpgZdULX.js";import"./check-DYUV24PK.js";import"./useTranslation-DUERVs_D.js";import"./arrow-up-right-Du8PQJQ9.js";import"./plus-CM5g5U_5.js";import"./sparkles-D8rAZwy1.js";import"./scale-DaRvixzY.js";const{expect:o,fn:l,userEvent:d,within:b}=__STORYBOOK_MODULE_TEST__,co={title:"Product examples/Home/Prompt categories",component:w,args:{onPick:l(),onHover:l()},decorators:[a=>c.jsx(g,{value:"existing",children:c.jsx(a,{})})]},r={play:async({canvasElement:a})=>{const p=b(a),n=h.getFixedT(null,"home");async function u(t){const y=n(`promptCategories.${t.id}.label`),f=n(`promptCategories.${t.id}.sub`),i=await p.findByRole("button",{name:e=>e.startsWith(y)&&e.includes(f),expanded:!1}),m=i.querySelector(".pf-home-category-icon"),s={name:e=>e.startsWith(t.prompts[0].text)};await o(m).toHaveClass(`pf-home-category-${t.id}-icon`),await d.click(i),await o(i).toHaveAttribute("aria-expanded","true"),await o(m).toHaveClass("pf-home-category-icon-selected"),await o(await p.findByRole("button",s)).toBeVisible(),await d.click(i),await o(i).toHaveAttribute("aria-expanded","false"),await o(m).toHaveClass(`pf-home-category-${t.id}-icon`),await o(p.queryByRole("button",s)).toBeNull()}for(const t of x)await u(t)}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
