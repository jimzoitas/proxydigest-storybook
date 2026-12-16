import{L as l}from"./LandingPage-DC_-GhdA.js";import"./iframe-CePv-lBW.js";import"./preload-helper-PPVm8Dsz.js";import"./button-BP8JDyTn.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-BvsdG_Xk.js";import"./useRender-iarS9i92.js";import"./useRenderElement-CMBnKgDV.js";import"./Indicator-7p4dvaAo.js";import"./cn-a2cGjBH1.js";import"./Button-labQxlQU.js";import"./useButton-D8Q-0Sn6.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-CUC3MhZW.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-DMcvv_z5.js";import"./createLucideIcon-DiXqwjyw.js";import"./separator-B6sfEcZP.js";import"./Separator-CJivawba.js";import"./Typography-XosuXTXE.js";import"./tooltip-BpdliXiR.js";/* empty css                 */import"./overlay-anchored-CtqTdKoV.js";import"./numeric-defaults-DSEJjs7i.js";import"./TooltipProvider-BeFLOjhj.js";import"./ReactStore-_IAzJR7R.js";import"./index-CRbCcA_c.js";import"./index-Cek0URo6.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-Bw5MM_FC.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-Do5DmRqN.js";import"./with-selector-DLFMtdh2.js";import"./FloatingRootStore-BWfvgMIL.js";import"./useOpenChangeComplete-DXzu0P9L.js";import"./useAnimationFrame-CN-Wwo8Y.js";import"./useOnMount-CWOdLxsK.js";import"./useTimeout-DPofB2XJ.js";import"./useTransitionStatus-4LO6T39z.js";import"./store-Bp7sAq7b.js";import"./useValueAsRef-MDqLawUC.js";import"./useBaseUiId-CADWuBAL.js";import"./safePolygon-BJMij-EF.js";import"./useFocus-BP7niCQN.js";import"./usePopupHandleStore-XoHhHvAM.js";import"./FloatingPortalLite-BIF49pNo.js";import"./usePositioner-BLHsC2T-.js";import"./DirectionContext-iQf1EVj6.js";import"./as-child-button-DEqCZMsU.js";import"./overlay-events-CAiV9Psu.js";/* empty css                            */import"./PopoverPopup-DcU7BjVa.js";import"./useTriggerFocusGuards-CMGFLQ58.js";import"./useOpenInteractionType-D0e4EEH0.js";import"./useValueChanged-H0fOaYiV.js";import"./inertValue-H5k_05Lu.js";import"./useTriggerSwitchTransition-8egAHt7D.js";import"./useAnchoredPopupScrollLock-B0aARRJD.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-DGtrrClq.js";import"./PreviewCardPopup-CF5jYWY_.js";import"./use-group-length-BCRbC7t7.js";import"./useTranslation-D0tu5PHh.js";const{expect:n,fn:s,userEvent:m,within:d}=__STORYBOOK_MODULE_TEST__,Ct={title:"Page layouts/Feature Landing",component:l,tags:["autodocs"],args:{title:"Explore formulation guidance",description:"A quiet introduction to a product area.",footer:"Early access",actionButtons:[{label:"Open local example",variant:"default",onClick:s()},{label:"Unavailable example",variant:"secondary",disabled:!0,onClick:s()}]},argTypes:{actionButtons:{control:!1},onGetStarted:{control:!1}},parameters:{docs:{description:{component:"The existing landing shell owns the centered title, explanatory copy, optional explicit actionButtons and early-access footer. Supply native button callbacks and disabled state; action labels must describe destinations or actions. With no actionButtons, the original Learn More visual and footer remain. Learn More currently has no callback in source; the legacy onGetStarted prop is accepted but unused. This page does not fabricate navigation for that placeholder. Explicit host actions are tested separately. Product modules choose their copy, permission visibility and routing."}}}},t={},e={play:async({canvasElement:p,args:c})=>{const i=d(p);await m.click(i.getByRole("button",{name:"Open local example"})),await n(c.actionButtons?.[0].onClick).toHaveBeenCalledTimes(1),await n(i.getByRole("button",{name:"Unavailable example"})).toBeDisabled()}},o={args:{actionButtons:void 0}},r={args:{title:"Develop and compare a complete collection of product concepts",description:"This longer explanation exercises natural wrapping without prescribing a product-specific route, request, authorization rule or success message."}},a={parameters:{docs:{description:{story:"Centered content frame → title and description → explicit action group OR authored early-access footer. The landing CSS file owns layout tokens; Button/Typography/Separator own their nested styles."}}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:"{}",...t.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
