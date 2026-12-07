import{L as l}from"./LandingPage-BIr9Rdz8.js";import"./iframe-BGrT9lZR.js";import"./preload-helper-PPVm8Dsz.js";import"./button-CG82sPN0.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-BaXxA86x.js";import"./useRender-CQ3RQ_P6.js";import"./useRenderElement-J7-_XUsp.js";import"./Indicator-D57qsbgj.js";import"./cn-a2cGjBH1.js";import"./Button-jU_UgGW-.js";import"./useButton-92_jVjmt.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-B7VBsaQ3.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-CXl8GWwt.js";import"./createLucideIcon-y1ESCmxp.js";import"./separator-CnwVI13N.js";import"./Separator-B7Pk9I27.js";import"./Typography-CqNERRWJ.js";import"./tooltip-DaDPtZsD.js";/* empty css                 */import"./overlay-anchored-0vfdGTpR.js";import"./numeric-defaults-BpAJhb5R.js";import"./TooltipProvider-D0exuuYD.js";import"./ReactStore-NyIDmNVt.js";import"./index-vtdEDIrG.js";import"./index-BOgj4Lza.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts--5wxbEi9.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-BEgy7gra.js";import"./with-selector-B2m1xC0y.js";import"./FloatingRootStore-C5CB3yAJ.js";import"./useOpenChangeComplete-A6kGu3QE.js";import"./useAnimationFrame-2b7T2o62.js";import"./useOnMount-QUNqGTWE.js";import"./useTimeout-DDFQX-qs.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-BJQ2RAW1.js";import"./store-CR3X1eyC.js";import"./useValueAsRef-5bIF4fX6.js";import"./useBaseUiId-BqLpP1rk.js";import"./safePolygon-CWvitoG4.js";import"./useFocus-BgANcu6J.js";import"./usePopupHandleStore-ouFs6UU4.js";import"./FloatingPortalLite-DYZHfB0g.js";import"./usePositioner-Cmbbwqdz.js";import"./DirectionContext-UGXugBhR.js";import"./as-child-button-BWrymgNx.js";import"./overlay-events-DjWGY3pA.js";/* empty css                            */import"./PopoverPopup-ClvrWjTw.js";import"./useTriggerFocusGuards-SEk3Uhq4.js";import"./useOpenInteractionType-BE0a9R4I.js";import"./useValueChanged-28SNCFE8.js";import"./inertValue-6Z9n_Hc3.js";import"./useTriggerSwitchTransition-CHhOJGXI.js";import"./useAnchoredPopupScrollLock-DfCAA-LC.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-CMEie4Nd.js";import"./PreviewCardPopup-BKC3CcOG.js";import"./use-group-length-DkWUJGTH.js";import"./useTranslation-CopEiDU8.js";const{expect:n,fn:s,userEvent:m,within:d}=__STORYBOOK_MODULE_TEST__,kt={title:"Page layouts/Feature Landing",component:l,tags:["autodocs"],args:{title:"Explore formulation guidance",description:"A quiet introduction to a product area.",footer:"Early access",actionButtons:[{label:"Open local example",variant:"default",onClick:s()},{label:"Unavailable example",variant:"secondary",disabled:!0,onClick:s()}]},argTypes:{actionButtons:{control:!1},onGetStarted:{control:!1}},parameters:{docs:{description:{component:"The existing landing shell owns the centered title, explanatory copy, optional explicit actionButtons and early-access footer. Supply native button callbacks and disabled state; action labels must describe destinations or actions. With no actionButtons, the original Learn More visual and footer remain. Learn More currently has no callback in source; the legacy onGetStarted prop is accepted but unused. This page does not fabricate navigation for that placeholder. Explicit host actions are tested separately. Product modules choose their copy, permission visibility and routing."}}}},t={},e={play:async({canvasElement:p,args:c})=>{const i=d(p);await m.click(i.getByRole("button",{name:"Open local example"})),await n(c.actionButtons?.[0].onClick).toHaveBeenCalledTimes(1),await n(i.getByRole("button",{name:"Unavailable example"})).toBeDisabled()}},o={args:{actionButtons:void 0}},r={args:{title:"Develop and compare a complete collection of product concepts",description:"This longer explanation exercises natural wrapping without prescribing a product-specific route, request, authorization rule or success message."}},a={parameters:{docs:{description:{story:"Centered content frame → title and description → explicit action group OR authored early-access footer. The landing CSS file owns layout tokens; Button/Typography/Separator own their nested styles."}}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:"{}",...t.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
}`,...a.parameters?.docs?.source}}};const Ot=["Playground","ExplicitActions","EarlyAccessPlaceholder","LongCopy","Anatomy"];export{a as Anatomy,o as EarlyAccessPlaceholder,e as ExplicitActions,r as LongCopy,t as Playground,Ot as __namedExportsOrder,kt as default};
