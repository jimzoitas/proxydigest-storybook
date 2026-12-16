import{L as l}from"./LandingPage-BCMqlc3e.js";import"./iframe-D8FNQgxf.js";import"./preload-helper-PPVm8Dsz.js";import"./button-Do2un5RK.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-D1PW86bV.js";import"./useRender-m0vEKkkW.js";import"./useRenderElement-BO4PJQui.js";import"./Indicator-BlFwV9fb.js";import"./cn-a2cGjBH1.js";import"./Button-CmEbQeKU.js";import"./useButton-C2XSa-da.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-D1RB0dzU.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-pQEcPhxN.js";import"./createLucideIcon-CGR1Q9zB.js";import"./separator-ZETEKhvu.js";import"./Separator-DVsnBrHz.js";import"./Typography-Cl6Dpmjl.js";import"./tooltip-Dxiif8p3.js";/* empty css                 */import"./overlay-anchored-czMaAPe6.js";import"./numeric-defaults-DSEJjs7i.js";import"./TooltipProvider-BXz3v6JZ.js";import"./ReactStore-DvAR2Iu1.js";import"./index-CJH8hT2g.js";import"./index-Pi21pPNA.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-CVoeFi1e.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-ClJkr2Fz.js";import"./with-selector-B2FOxClz.js";import"./FloatingRootStore-DscUMh4G.js";import"./useOpenChangeComplete-G4mCNxQT.js";import"./useAnimationFrame-E7kvnAU4.js";import"./useOnMount-CJNdQ3_g.js";import"./useTimeout-CosnqtH5.js";import"./useTransitionStatus-Dk4sKdCE.js";import"./store-CMZ042Xx.js";import"./useValueAsRef-Ba0i8lPe.js";import"./useBaseUiId-8-y_KJNT.js";import"./safePolygon-C51KduxO.js";import"./useFocus-BHfZJB_Q.js";import"./usePopupHandleStore-BMlT8C6J.js";import"./FloatingPortalLite-z2Bnv2Yp.js";import"./usePositioner-ZqYVIsRV.js";import"./DirectionContext-CQsR29Ip.js";import"./as-child-button-CRrBQKxX.js";import"./overlay-events-D378ggrC.js";/* empty css                            */import"./PopoverPopup-B_Un6Mqe.js";import"./useTriggerFocusGuards-CgbmiY9v.js";import"./useOpenInteractionType-CbSndmAW.js";import"./useValueChanged-Sr4wmEQV.js";import"./inertValue-pZGyyqyA.js";import"./useTriggerSwitchTransition-DZJaOhB6.js";import"./useAnchoredPopupScrollLock-BaJ6l-z1.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-BSxkwgb5.js";import"./PreviewCardPopup-CgiQYZNP.js";import"./use-group-length-Duc1X_RK.js";import"./useTranslation-CiX1zNw0.js";const{expect:n,fn:s,userEvent:m,within:d}=__STORYBOOK_MODULE_TEST__,Ct={title:"Page layouts/Feature Landing",component:l,tags:["autodocs"],args:{title:"Explore formulation guidance",description:"A quiet introduction to a product area.",footer:"Early access",actionButtons:[{label:"Open local example",variant:"default",onClick:s()},{label:"Unavailable example",variant:"secondary",disabled:!0,onClick:s()}]},argTypes:{actionButtons:{control:!1},onGetStarted:{control:!1}},parameters:{docs:{description:{component:"The existing landing shell owns the centered title, explanatory copy, optional explicit actionButtons and early-access footer. Supply native button callbacks and disabled state; action labels must describe destinations or actions. With no actionButtons, the original Learn More visual and footer remain. Learn More currently has no callback in source; the legacy onGetStarted prop is accepted but unused. This page does not fabricate navigation for that placeholder. Explicit host actions are tested separately. Product modules choose their copy, permission visibility and routing."}}}},t={},e={play:async({canvasElement:p,args:c})=>{const i=d(p);await m.click(i.getByRole("button",{name:"Open local example"})),await n(c.actionButtons?.[0].onClick).toHaveBeenCalledTimes(1),await n(i.getByRole("button",{name:"Unavailable example"})).toBeDisabled()}},o={args:{actionButtons:void 0}},r={args:{title:"Develop and compare a complete collection of product concepts",description:"This longer explanation exercises natural wrapping without prescribing a product-specific route, request, authorization rule or success message."}},a={parameters:{docs:{description:{story:"Centered content frame → title and description → explicit action group OR authored early-access footer. The landing CSS file owns layout tokens; Button/Typography/Separator own their nested styles."}}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:"{}",...t.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
