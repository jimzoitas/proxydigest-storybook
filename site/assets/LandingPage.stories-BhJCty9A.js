import{L as l}from"./LandingPage-DD7p8Slk.js";import"./iframe-DlB6GblJ.js";import"./preload-helper-PPVm8Dsz.js";import"./button-CHQohrPH.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-BT5ERSVQ.js";import"./useRender-BcbBdk8M.js";import"./useRenderElement-rLyO6dM9.js";import"./Indicator-CBoWNKYQ.js";import"./cn-a2cGjBH1.js";import"./Button-Dd0f3bTV.js";import"./useButton-DF5-HS7a.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-BOZQAQpi.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-Bb2qm2LB.js";import"./createLucideIcon-DVgpt0Mg.js";import"./separator-Cq0wJ5Km.js";import"./Separator-BTXapA1M.js";import"./Typography-BfZWAraJ.js";import"./tooltip-BrE07tzG.js";/* empty css                 */import"./overlay-anchored-vLhPR2jc.js";import"./numeric-defaults-Vreoz46H.js";import"./TooltipProvider-B52GJitA.js";import"./ReactStore-atyLtf8t.js";import"./index-DN8APq1r.js";import"./index-Bf5mdbvN.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-uYyVAdbw.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-BMUF3hEd.js";import"./with-selector-DtubEn9l.js";import"./FloatingRootStore-BgoMbhWp.js";import"./useOpenChangeComplete-BNtigkJ6.js";import"./useAnimationFrame-CSr8fnoP.js";import"./useOnMount-CODIq-rm.js";import"./useTimeout-J9gmerqb.js";import"./useTransitionStatus-CkW-4sLP.js";import"./store-BX83Sihh.js";import"./useValueAsRef-Cp7worCr.js";import"./useBaseUiId-CSFPF_E-.js";import"./safePolygon-Bdw1eiaw.js";import"./useFocus-BW7fKChS.js";import"./usePopupHandleStore-Cr1NVTvl.js";import"./FloatingPortalLite-BM0T0yeP.js";import"./usePositioner-Bsy0NG-3.js";import"./DirectionContext-DFJTDGNd.js";import"./as-child-button-DG8VMWaU.js";import"./overlay-events-DaIPRmOU.js";/* empty css                            */import"./PopoverPopup-jpSY-IyV.js";import"./useTriggerFocusGuards-DzOyxdMj.js";import"./useOpenInteractionType-CBXcEEIb.js";import"./useValueChanged-P9jJU8A7.js";import"./inertValue-DaRtnS2V.js";import"./useTriggerSwitchTransition-C4TlcBw3.js";import"./useAnchoredPopupScrollLock-CeZrSzZJ.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-Cux72Kkb.js";import"./PreviewCardPopup-vqjrjMGp.js";import"./use-group-length-BLjKgc-1.js";import"./useTranslation-MnMn1eMs.js";const{expect:n,fn:s,userEvent:m,within:d}=__STORYBOOK_MODULE_TEST__,Ct={title:"Page layouts/Feature Landing",component:l,tags:["autodocs"],args:{title:"Explore formulation guidance",description:"A quiet introduction to a product area.",footer:"Early access",actionButtons:[{label:"Open local example",variant:"default",onClick:s()},{label:"Unavailable example",variant:"secondary",disabled:!0,onClick:s()}]},argTypes:{actionButtons:{control:!1},onGetStarted:{control:!1}},parameters:{docs:{description:{component:"The existing landing shell owns the centered title, explanatory copy, optional explicit actionButtons and early-access footer. Supply native button callbacks and disabled state; action labels must describe destinations or actions. With no actionButtons, the original Learn More visual and footer remain. Learn More currently has no callback in source; the legacy onGetStarted prop is accepted but unused. This page does not fabricate navigation for that placeholder. Explicit host actions are tested separately. Product modules choose their copy, permission visibility and routing."}}}},t={},e={play:async({canvasElement:p,args:c})=>{const i=d(p);await m.click(i.getByRole("button",{name:"Open local example"})),await n(c.actionButtons?.[0].onClick).toHaveBeenCalledTimes(1),await n(i.getByRole("button",{name:"Unavailable example"})).toBeDisabled()}},o={args:{actionButtons:void 0}},r={args:{title:"Develop and compare a complete collection of product concepts",description:"This longer explanation exercises natural wrapping without prescribing a product-specific route, request, authorization rule or success message."}},a={parameters:{docs:{description:{story:"Centered content frame → title and description → explicit action group OR authored early-access footer. The landing CSS file owns layout tokens; Button/Typography/Separator own their nested styles."}}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:"{}",...t.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
