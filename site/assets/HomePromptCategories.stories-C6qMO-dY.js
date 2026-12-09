import{j as c,i as h}from"./iframe-_56X44Hs.js";import{A as g}from"./AppModeProvider-B4NXwNNZ.js";import{H as w}from"./HomePromptCategories-oQGJcB-i.js";import{P as x}from"./home-prompt-categories-CxJC0K2V.js";import"./preload-helper-PPVm8Dsz.js";import"./use-app-mode-57wDvF5c.js";import"./numeric-defaults-CmUSL4q5.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./Text-CZmColVK.js";import"./details-badge-D1Ecqhf8.js";import"./chevron-right-ClKQSuD6.js";import"./createLucideIcon-7ScmQdiu.js";import"./chunk-WWGJGFF6-CeJ2Xjc4.js";import"./badge-CJJJhgBe.js";import"./index-B8k91cqS.js";import"./x-DrXJhQKW.js";import"./Typography-D2vqCMzG.js";import"./tooltip-CI4Cy1RW.js";/* empty css                 */import"./overlay-anchored-BsuD_CYm.js";import"./slot-C7xIrYtu.js";import"./useRender-CKPx4Mo2.js";import"./useRenderElement-CciWZo2i.js";import"./TooltipProvider-CXTiPFR2.js";import"./ReactStore-eHXzSb3z.js";import"./index-DGhs7yDi.js";import"./index-VeCSKjXa.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-DurYuqzJ.js";import"./useIsoLayoutEffect-Da_oLy_c.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-CPMcSHv5.js";import"./with-selector-DfPJafmd.js";import"./FloatingRootStore-BRHKexKJ.js";import"./useOpenChangeComplete-VP6subOx.js";import"./useAnimationFrame-BiNgyYES.js";import"./useOnMount-ClkAGJZC.js";import"./useTimeout--C7fZTn_.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-BQgP_OjF.js";import"./store-zbUAYGh1.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-9rKS0uL_.js";import"./useBaseUiId-zgs9yxdm.js";import"./safePolygon-Ds_rrs1q.js";import"./useFocus-BbZrdfp5.js";import"./usePopupHandleStore-OpmqdgWh.js";import"./FloatingPortalLite-CIEH7z7H.js";import"./usePositioner-WSIrxdQK.js";import"./DirectionContext-BSTFnwRP.js";import"./as-child-button-BqMbgzhs.js";import"./overlay-events-GoUfqAPT.js";/* empty css                            */import"./PopoverPopup-DlhuC5sL.js";import"./useButton-B7kTyOtu.js";import"./useTriggerFocusGuards-BJBXi-x4.js";import"./useOpenInteractionType-luVucKG8.js";import"./useValueChanged-HEK9YlTT.js";import"./inertValue-BiaxdMnb.js";import"./useTriggerSwitchTransition-CFQotKzh.js";import"./useAnchoredPopupScrollLock-Bgnut9fU.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-_ksP5ewP.js";import"./PreviewCardPopup-BK-TkrDN.js";import"./use-group-length-1kZ0DaOY.js";import"./dropdown-menu-DBFWXHmh.js";import"./menu-D0H8QksD.js";import"./DirectionProvider-DHPBPENE.js";import"./MenuList-DfQhlMMv.js";import"./MenuSubmenuTrigger-C5598rIA.js";import"./useControlled-BU8eHQBn.js";import"./useCompositeListItem-CjvWyHrm.js";import"./CompositeList-CvwKzuOM.js";import"./getHighlightReason-Dvm0IK2E.js";import"./useTypeahead-Cf8rIKo6.js";import"./getPseudoElementBounds-B0FU7V8q.js";import"./serializeValue-B8e3iXO-.js";import"./CompositeItem-BOKNSOlC.js";import"./useCompositeItem-DctSFVf9.js";import"./filter-r9FszoJX.js";import"./stringifyLocale-BMPUsiav.js";import"./Separator-CzbFa1O6.js";import"./input-BPNltuMy.js";import"./field-presentation-BnB5_9Rj.js";/* empty css                    */import"./circle-Du1gWj3X.js";import"./check-rZtBOOdX.js";import"./useTranslation-BE2yY5cV.js";import"./arrow-up-right-BMIOZJ5f.js";import"./plus-CLOxyDp7.js";import"./sparkles-BGHhxyFz.js";import"./scale-Dw8-zBnO.js";const{expect:o,fn:l,userEvent:d,within:b}=__STORYBOOK_MODULE_TEST__,co={title:"Product examples/Home/Prompt categories",component:w,args:{onPick:l(),onHover:l()},decorators:[a=>c.jsx(g,{value:"existing",children:c.jsx(a,{})})]},r={play:async({canvasElement:a})=>{const p=b(a),n=h.getFixedT(null,"home");async function u(t){const y=n(`promptCategories.${t.id}.label`),f=n(`promptCategories.${t.id}.sub`),i=await p.findByRole("button",{name:e=>e.startsWith(y)&&e.includes(f),expanded:!1}),m=i.querySelector(".pf-home-category-icon"),s={name:e=>e.startsWith(t.prompts[0].text)};await o(m).toHaveClass(`pf-home-category-${t.id}-icon`),await d.click(i),await o(i).toHaveAttribute("aria-expanded","true"),await o(m).toHaveClass("pf-home-category-icon-selected"),await o(await p.findByRole("button",s)).toBeVisible(),await d.click(i),await o(i).toHaveAttribute("aria-expanded","false"),await o(m).toHaveClass(`pf-home-category-${t.id}-icon`),await o(p.queryByRole("button",s)).toBeNull()}for(const t of x)await u(t)}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
