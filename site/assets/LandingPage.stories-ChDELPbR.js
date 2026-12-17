import{L as l}from"./LandingPage-hHhlL8K2.js";import"./iframe-DmT36txJ.js";import"./preload-helper-PPVm8Dsz.js";import"./button-DX7rnRt7.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-CxzD90YJ.js";import"./useRender-DWoQ0tpy.js";import"./useRenderElement-BGiW4-44.js";import"./Indicator-UOr1NP2O.js";import"./cn-a2cGjBH1.js";import"./Button-BDPN9hXo.js";import"./useButton-OYxZZYKg.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-DcF_A7ta.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-RiBd7hxc.js";import"./createLucideIcon-DA1k4Mg_.js";import"./separator-CFC5PX7Q.js";import"./Separator-BD7SjU8i.js";import"./Typography-SuB0JZWC.js";import"./tooltip-CQiXuyZG.js";/* empty css                 */import"./overlay-anchored-C3WPpt3R.js";import"./numeric-defaults-DSEJjs7i.js";import"./TooltipProvider-CYTMbzg5.js";import"./ReactStore-CPCBxJd-.js";import"./index-huqZoExd.js";import"./index-BIJPiZvI.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-CGY_89vY.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-B9xXMgxR.js";import"./with-selector-1yfeg8BW.js";import"./FloatingRootStore-CMivMYh8.js";import"./useOpenChangeComplete-BvGKX_5K.js";import"./useAnimationFrame-DOulkLTq.js";import"./useOnMount-DBiDATVR.js";import"./useTimeout-CXWTuvPf.js";import"./useTransitionStatus-Iuyue52Q.js";import"./store-Do1g5fNY.js";import"./useValueAsRef-Bok1gy6o.js";import"./useBaseUiId-324eSIC4.js";import"./safePolygon-fVj44IuO.js";import"./useFocus-Doa_EjkO.js";import"./usePopupHandleStore-zxS4B6pg.js";import"./FloatingPortalLite-Cr1TxAOE.js";import"./usePositioner-DkU-izN-.js";import"./DirectionContext-afgOTGW3.js";import"./as-child-button-BhqWm59-.js";import"./overlay-events-BlIHYsv5.js";/* empty css                            */import"./PopoverPopup-B1VJ9fW_.js";import"./useTriggerFocusGuards-ChCpw7Nj.js";import"./useOpenInteractionType-CpYV-QlR.js";import"./useValueChanged-BN4fhzSF.js";import"./inertValue-Cr0cyC5x.js";import"./useTriggerSwitchTransition-B755CPyM.js";import"./useAnchoredPopupScrollLock-BJOsa20z.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-9eBfkB_I.js";import"./PreviewCardPopup-CY6B1oHB.js";import"./use-group-length-BvF1tuUh.js";import"./useTranslation-COK5jVkW.js";const{expect:n,fn:s,userEvent:m,within:d}=__STORYBOOK_MODULE_TEST__,Ct={title:"Page layouts/Feature Landing",component:l,tags:["autodocs"],args:{title:"Explore formulation guidance",description:"A quiet introduction to a product area.",footer:"Early access",actionButtons:[{label:"Open local example",variant:"default",onClick:s()},{label:"Unavailable example",variant:"secondary",disabled:!0,onClick:s()}]},argTypes:{actionButtons:{control:!1},onGetStarted:{control:!1}},parameters:{docs:{description:{component:"The existing landing shell owns the centered title, explanatory copy, optional explicit actionButtons and early-access footer. Supply native button callbacks and disabled state; action labels must describe destinations or actions. With no actionButtons, the original Learn More visual and footer remain. Learn More currently has no callback in source; the legacy onGetStarted prop is accepted but unused. This page does not fabricate navigation for that placeholder. Explicit host actions are tested separately. Product modules choose their copy, permission visibility and routing."}}}},t={},e={play:async({canvasElement:p,args:c})=>{const i=d(p);await m.click(i.getByRole("button",{name:"Open local example"})),await n(c.actionButtons?.[0].onClick).toHaveBeenCalledTimes(1),await n(i.getByRole("button",{name:"Unavailable example"})).toBeDisabled()}},o={args:{actionButtons:void 0}},r={args:{title:"Develop and compare a complete collection of product concepts",description:"This longer explanation exercises natural wrapping without prescribing a product-specific route, request, authorization rule or success message."}},a={parameters:{docs:{description:{story:"Centered content frame → title and description → explicit action group OR authored early-access footer. The landing CSS file owns layout tokens; Button/Typography/Separator own their nested styles."}}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:"{}",...t.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement,
    args
  }) => {
    const c = within(canvasElement);
    await userEvent.click(c.getByRole("button", {
      name: "Open local example"
    }));
    await expect(args.actionButtons?.[0].onClick).toHaveBeenCalledTimes(1);
    await expect(c.getByRole("button", {
      name: "Unavailable example"
    })).toBeDisabled();
  }
}`,...e.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    actionButtons: undefined
  }
}`,...o.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    title: "Develop and compare a complete collection of product concepts",
    description: "This longer explanation exercises natural wrapping without prescribing a product-specific route, request, authorization rule or success message."
  }
}`,...r.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      description: {
        story: "Centered content frame → title and description → explicit action group OR authored early-access footer. The landing CSS file owns layout tokens; Button/Typography/Separator own their nested styles."
      }
    }
  }
}`,...a.parameters?.docs?.source}}};const kt=["Playground","ExplicitActions","EarlyAccessPlaceholder","LongCopy","Anatomy"];export{a as Anatomy,o as EarlyAccessPlaceholder,e as ExplicitActions,r as LongCopy,t as Playground,kt as __namedExportsOrder,Ct as default};
