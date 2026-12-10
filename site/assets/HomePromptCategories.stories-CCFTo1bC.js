import{j as c,i as h}from"./iframe-i7J4H0i-.js";import{A as g}from"./AppModeProvider-CQtE6WBR.js";import{H as w}from"./HomePromptCategories-CUy-4bRY.js";import{P as x}from"./home-prompt-categories-BzlBVHVZ.js";import"./preload-helper-PPVm8Dsz.js";import"./use-app-mode-DPkhyd3J.js";import"./numeric-defaults-CEb0hA8-.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./Text-BN6hw1U9.js";import"./ListItem-C_XwqK3D.js";import"./chevron-right-dRLxq0sZ.js";import"./createLucideIcon-CTOGTvxC.js";import"./chunk-WWGJGFF6-BSyBP2J-.js";/* empty css                      */import"./badge-CSyRPFNr.js";import"./index-B8k91cqS.js";import"./x-CarLLnaM.js";import"./Typography-DawWPyie.js";import"./tooltip-D1OZI5Ln.js";/* empty css                 */import"./overlay-anchored-CLYrSDOn.js";import"./slot-B-F0yDUH.js";import"./useRender-BwMPWdfR.js";import"./useRenderElement-C_4Sdob6.js";import"./TooltipProvider-BCi6pxql.js";import"./ReactStore-fjE7Ev60.js";import"./index-C9JHNWZB.js";import"./index-BqaEnZwZ.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-BTqOeHbu.js";import"./useIsoLayoutEffect-BEGvrGLH.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-D3kb4OBI.js";import"./with-selector-BmO_npoF.js";import"./FloatingRootStore-CThhGMP0.js";import"./useOpenChangeComplete-vcK6Zjnm.js";import"./useAnimationFrame-DwxE80BR.js";import"./useOnMount-DluwfJR1.js";import"./useTimeout-Cb6ELCpy.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-BkwXnxbF.js";import"./store-DKmDz6oQ.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-BSx7kni9.js";import"./useBaseUiId-CB4Hn50s.js";import"./safePolygon-D06wCyxJ.js";import"./useFocus-DTBaCCTW.js";import"./usePopupHandleStore-B5MYUN4E.js";import"./FloatingPortalLite-QT2yztxw.js";import"./usePositioner-CThXb9Bs.js";import"./DirectionContext-UM67Wly8.js";import"./as-child-button-DKsGAs9f.js";import"./overlay-events-Ai0gMEKO.js";/* empty css                            */import"./PopoverPopup-Y7JZvwhh.js";import"./useButton-CcGZA7hR.js";import"./useTriggerFocusGuards-BUWipOYm.js";import"./useOpenInteractionType-DcDKqmg7.js";import"./useValueChanged-CcgPv7Q_.js";import"./inertValue-BtwVQ0Si.js";import"./useTriggerSwitchTransition-CC3QOdSU.js";import"./useAnchoredPopupScrollLock-BJv2kncJ.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-CrRH0mDq.js";import"./PreviewCardPopup-ZAWv24Iz.js";import"./use-group-length-D9chhXjX.js";import"./dropdown-menu-BrDTP7Qf.js";import"./menu-BdN25T5h.js";import"./DirectionProvider-DTLIuN1T.js";import"./MenuList-DKImC_ys.js";import"./MenuSubmenuTrigger-C8KJTCx-.js";import"./useControlled-BOGwylMK.js";import"./useCompositeListItem-LwntFrxI.js";import"./CompositeList-BNn6kUDB.js";import"./getHighlightReason-BnP10I6K.js";import"./useTypeahead-Kr5Fgx3P.js";import"./getPseudoElementBounds-BYaDgv6S.js";import"./serializeValue-B8e3iXO-.js";import"./CompositeItem-BOE3_gYa.js";import"./useCompositeItem-35phD0ei.js";import"./filter-DINgut1u.js";import"./stringifyLocale-BMPUsiav.js";import"./Separator-YrWi7MAl.js";import"./input-DoC6L8wW.js";import"./field-presentation-5V3YKkvL.js";/* empty css                    */import"./circle-Do4-HNX4.js";import"./check-fA2YdcSr.js";import"./useTranslation-DMr_TXJj.js";import"./arrow-up-right-DFLw6cz6.js";import"./plus-Bcj5y8I8.js";import"./sparkles-BRWFORg9.js";import"./scale-woGlsM92.js";const{expect:o,fn:l,userEvent:d,within:b}=__STORYBOOK_MODULE_TEST__,lo={title:"Product examples/Home/Prompt categories",component:w,args:{onPick:l(),onHover:l()},decorators:[a=>c.jsx(g,{value:"existing",children:c.jsx(a,{})})]},r={play:async({canvasElement:a})=>{const p=b(a),n=h.getFixedT(null,"home");async function u(t){const y=n(`promptCategories.${t.id}.label`),f=n(`promptCategories.${t.id}.sub`),i=await p.findByRole("button",{name:e=>e.startsWith(y)&&e.includes(f),expanded:!1}),m=i.querySelector(".pf-home-category-icon"),s={name:e=>e.startsWith(t.prompts[0].text)};await o(m).toHaveClass(`pf-home-category-${t.id}-icon`),await d.click(i),await o(i).toHaveAttribute("aria-expanded","true"),await o(m).toHaveClass("pf-home-category-icon-selected"),await o(await p.findByRole("button",s)).toBeVisible(),await d.click(i),await o(i).toHaveAttribute("aria-expanded","false"),await o(m).toHaveClass(`pf-home-category-${t.id}-icon`),await o(p.queryByRole("button",s)).toBeNull()}for(const t of x)await u(t)}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
