import{L as l}from"./LandingPage-GU9exu4e.js";import"./iframe-BmByrr4k.js";import"./preload-helper-PPVm8Dsz.js";import"./button-uTJt83aR.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-BbxtmZtN.js";import"./useRender-C8ubuo-j.js";import"./useRenderElement-CfYZvgoT.js";import"./Indicator-DJJOXQ5y.js";import"./cn-a2cGjBH1.js";import"./Button-kIJ-NXAc.js";import"./useButton-DROOd3Sf.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-y9zYCbI9.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-BmXIy2Zn.js";import"./createLucideIcon-BQUw3Uu4.js";import"./separator-DVSWkJIl.js";import"./Separator-CsYQrf-R.js";import"./Typography-fxH6OEMs.js";import"./tooltip-Ds5tKIh-.js";/* empty css                 */import"./overlay-anchored-Dt2LDSIo.js";import"./numeric-defaults-BBH2NAi5.js";import"./TooltipProvider-C7D8AY8y.js";import"./ReactStore-_Syk8YGd.js";import"./index-DmV6dYil.js";import"./index-CwVL2OWv.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-BifPFf0I.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-DNqVLOCM.js";import"./with-selector-BKTtyo5F.js";import"./FloatingRootStore-Fm0xhTKI.js";import"./useOpenChangeComplete-BcmCRlcX.js";import"./useAnimationFrame-BZ3rQzxo.js";import"./useOnMount-YcWfIKnH.js";import"./useTimeout-DQdmNlAx.js";import"./useTransitionStatus-HDGJAzXy.js";import"./store-BVPEdeLH.js";import"./useValueAsRef-C9YDvKq3.js";import"./useBaseUiId-jbywS4kT.js";import"./safePolygon-DuvU5AMw.js";import"./useFocus-Doacxioh.js";import"./usePopupHandleStore-ifvmwZBK.js";import"./FloatingPortalLite-Da5_-kUs.js";import"./usePositioner-viivgkqg.js";import"./DirectionContext-D1rFwH0B.js";import"./as-child-button-Kt5kWpM6.js";import"./overlay-events-C68PBcn2.js";/* empty css                            */import"./PopoverPopup-DaFRKQlq.js";import"./useTriggerFocusGuards-p6wxS6iu.js";import"./useOpenInteractionType-Buxdimoz.js";import"./useValueChanged-D7Iobklf.js";import"./inertValue-DQ36W6ew.js";import"./useTriggerSwitchTransition-t4pwqFSX.js";import"./useAnchoredPopupScrollLock-ptlUjc82.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-CScRHtOw.js";import"./PreviewCardPopup-i32_zeTh.js";import"./use-group-length-on68hQXC.js";import"./useTranslation-CvrIsu5J.js";const{expect:n,fn:s,userEvent:m,within:d}=__STORYBOOK_MODULE_TEST__,Ct={title:"Page layouts/Feature Landing",component:l,tags:["autodocs"],args:{title:"Explore formulation guidance",description:"A quiet introduction to a product area.",footer:"Early access",actionButtons:[{label:"Open local example",variant:"default",onClick:s()},{label:"Unavailable example",variant:"secondary",disabled:!0,onClick:s()}]},argTypes:{actionButtons:{control:!1},onGetStarted:{control:!1}},parameters:{docs:{description:{component:"The existing landing shell owns the centered title, explanatory copy, optional explicit actionButtons and early-access footer. Supply native button callbacks and disabled state; action labels must describe destinations or actions. With no actionButtons, the original Learn More visual and footer remain. Learn More currently has no callback in source; the legacy onGetStarted prop is accepted but unused. This page does not fabricate navigation for that placeholder. Explicit host actions are tested separately. Product modules choose their copy, permission visibility and routing."}}}},t={},e={play:async({canvasElement:p,args:c})=>{const i=d(p);await m.click(i.getByRole("button",{name:"Open local example"})),await n(c.actionButtons?.[0].onClick).toHaveBeenCalledTimes(1),await n(i.getByRole("button",{name:"Unavailable example"})).toBeDisabled()}},o={args:{actionButtons:void 0}},r={args:{title:"Develop and compare a complete collection of product concepts",description:"This longer explanation exercises natural wrapping without prescribing a product-specific route, request, authorization rule or success message."}},a={parameters:{docs:{description:{story:"Centered content frame → title and description → explicit action group OR authored early-access footer. The landing CSS file owns layout tokens; Button/Typography/Separator own their nested styles."}}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:"{}",...t.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
