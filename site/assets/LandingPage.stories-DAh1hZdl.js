import{L as l}from"./LandingPage-PWn1c5i4.js";import"./iframe-e4GkndCw.js";import"./preload-helper-PPVm8Dsz.js";import"./button-DGQPXtWm.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-B1wocYn3.js";import"./useRender-Dcr7145s.js";import"./useRenderElement-CIorEerc.js";import"./Indicator-C-qM3-py.js";import"./cn-a2cGjBH1.js";import"./Button-Caiqi9EH.js";import"./useButton-Cu4NxQw5.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-eQlzcyxz.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-DKYHTCU-.js";import"./createLucideIcon-Zgh6Z72Q.js";import"./separator-Clm5kQF7.js";import"./Separator-Bpn8Tjjk.js";import"./Typography-BhrQ5rKz.js";import"./tooltip-V44I-02F.js";/* empty css                 */import"./overlay-anchored-Cv9Yy-5a.js";import"./numeric-defaults-BBH2NAi5.js";import"./TooltipProvider-DuF8dQDr.js";import"./ReactStore-CqRh0BzA.js";import"./index-BrUW40lK.js";import"./index-y0pqZEJY.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-CdR_ojJS.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-44864n22.js";import"./with-selector-DhD6NOJ8.js";import"./FloatingRootStore-BT8ANM8k.js";import"./useOpenChangeComplete-Dew7RMG-.js";import"./useAnimationFrame-CcxU5xID.js";import"./useOnMount-B1gzZUP7.js";import"./useTimeout-D1mTJjOu.js";import"./useTransitionStatus-ACFbRIoP.js";import"./store-BNKNej4X.js";import"./useValueAsRef-5aIXhhS9.js";import"./useBaseUiId-CL5lvkCs.js";import"./safePolygon-CLyXM2LM.js";import"./useFocus-Cpp3CRHv.js";import"./usePopupHandleStore-Og020DOz.js";import"./FloatingPortalLite-DnJhP3_o.js";import"./usePositioner-DhGL-nnj.js";import"./DirectionContext-BjWJHpT0.js";import"./as-child-button-BeWgBCUP.js";import"./overlay-events-BK8Y_NnK.js";/* empty css                            */import"./PopoverPopup-VwmVCUxG.js";import"./useTriggerFocusGuards-UYIZoHsx.js";import"./useOpenInteractionType-CmqERKIh.js";import"./useValueChanged-kH9dhgK5.js";import"./inertValue-BjTa_FpR.js";import"./useTriggerSwitchTransition-DH04dQ7t.js";import"./useAnchoredPopupScrollLock-CULL6EoY.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-Cvb1KjoM.js";import"./PreviewCardPopup-BIFWVAds.js";import"./use-group-length-Ded0gxNf.js";import"./useTranslation-CI8gkVlD.js";const{expect:n,fn:s,userEvent:m,within:d}=__STORYBOOK_MODULE_TEST__,Ct={title:"Page layouts/Feature Landing",component:l,tags:["autodocs"],args:{title:"Explore formulation guidance",description:"A quiet introduction to a product area.",footer:"Early access",actionButtons:[{label:"Open local example",variant:"default",onClick:s()},{label:"Unavailable example",variant:"secondary",disabled:!0,onClick:s()}]},argTypes:{actionButtons:{control:!1},onGetStarted:{control:!1}},parameters:{docs:{description:{component:"The existing landing shell owns the centered title, explanatory copy, optional explicit actionButtons and early-access footer. Supply native button callbacks and disabled state; action labels must describe destinations or actions. With no actionButtons, the original Learn More visual and footer remain. Learn More currently has no callback in source; the legacy onGetStarted prop is accepted but unused. This page does not fabricate navigation for that placeholder. Explicit host actions are tested separately. Product modules choose their copy, permission visibility and routing."}}}},t={},e={play:async({canvasElement:p,args:c})=>{const i=d(p);await m.click(i.getByRole("button",{name:"Open local example"})),await n(c.actionButtons?.[0].onClick).toHaveBeenCalledTimes(1),await n(i.getByRole("button",{name:"Unavailable example"})).toBeDisabled()}},o={args:{actionButtons:void 0}},r={args:{title:"Develop and compare a complete collection of product concepts",description:"This longer explanation exercises natural wrapping without prescribing a product-specific route, request, authorization rule or success message."}},a={parameters:{docs:{description:{story:"Centered content frame → title and description → explicit action group OR authored early-access footer. The landing CSS file owns layout tokens; Button/Typography/Separator own their nested styles."}}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:"{}",...t.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
