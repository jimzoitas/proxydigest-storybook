import{L as l}from"./LandingPage-Deuf3aU1.js";import"./iframe-V06HJdK_.js";import"./preload-helper-PPVm8Dsz.js";import"./button-zAkBOzpY.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-m27eK3Lc.js";import"./useRender-DpbXPDyf.js";import"./useRenderElement-BlP6vld-.js";import"./Indicator-CWhK4kv6.js";import"./cn-a2cGjBH1.js";import"./Button-r3vrc-BQ.js";import"./useButton-ERvNOMVz.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-t8Dv-PTp.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-5BCGmSfJ.js";import"./createLucideIcon-DPWUeVTS.js";import"./separator-D-eLqMt9.js";import"./Separator--pOhNLkx.js";import"./Typography-BbZVK5t8.js";import"./tooltip-CL_NaC1o.js";/* empty css                 */import"./overlay-anchored-BrlfKpvK.js";import"./numeric-defaults-CEb0hA8-.js";import"./TooltipProvider-Cg-_o9UF.js";import"./ReactStore-WgN2Loua.js";import"./index-CWz8S3mx.js";import"./index-AWjvUj55.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-DIkCOB6o.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-ZzMua6RU.js";import"./with-selector-C746CyUb.js";import"./FloatingRootStore-D8VLIvXn.js";import"./useOpenChangeComplete-BnjwVmJV.js";import"./useAnimationFrame-CR9wg-Qk.js";import"./useOnMount-DZvbq-zy.js";import"./useTimeout-kkpHo-pI.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-BU44-aeI.js";import"./store-INJir0Sv.js";import"./useValueAsRef-BlcKJec_.js";import"./useBaseUiId-BZcoGFV5.js";import"./safePolygon-BX8t9mb0.js";import"./useFocus-qMpfn2x1.js";import"./usePopupHandleStore-CzVtlqgG.js";import"./FloatingPortalLite-BpzuB1Bb.js";import"./usePositioner-D3ENuDqn.js";import"./DirectionContext-BpjKQnTz.js";import"./as-child-button-DdHU4-JR.js";import"./overlay-events-Iqq70ZQI.js";/* empty css                            */import"./PopoverPopup-CBAgA5Lw.js";import"./useTriggerFocusGuards-BQU602pF.js";import"./useOpenInteractionType-DgLQXPun.js";import"./useValueChanged-B5GCCfOF.js";import"./inertValue-CXa8bl6j.js";import"./useTriggerSwitchTransition-WK0n2IrX.js";import"./useAnchoredPopupScrollLock-Cv6ubFhc.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-mB8MryDl.js";import"./PreviewCardPopup-tIwAQ1B3.js";import"./use-group-length-CjK5oS9b.js";import"./useTranslation-Co8rytab.js";const{expect:n,fn:s,userEvent:m,within:d}=__STORYBOOK_MODULE_TEST__,kt={title:"Page layouts/Feature Landing",component:l,tags:["autodocs"],args:{title:"Explore formulation guidance",description:"A quiet introduction to a product area.",footer:"Early access",actionButtons:[{label:"Open local example",variant:"default",onClick:s()},{label:"Unavailable example",variant:"secondary",disabled:!0,onClick:s()}]},argTypes:{actionButtons:{control:!1},onGetStarted:{control:!1}},parameters:{docs:{description:{component:"The existing landing shell owns the centered title, explanatory copy, optional explicit actionButtons and early-access footer. Supply native button callbacks and disabled state; action labels must describe destinations or actions. With no actionButtons, the original Learn More visual and footer remain. Learn More currently has no callback in source; the legacy onGetStarted prop is accepted but unused. This page does not fabricate navigation for that placeholder. Explicit host actions are tested separately. Product modules choose their copy, permission visibility and routing."}}}},t={},e={play:async({canvasElement:p,args:c})=>{const i=d(p);await m.click(i.getByRole("button",{name:"Open local example"})),await n(c.actionButtons?.[0].onClick).toHaveBeenCalledTimes(1),await n(i.getByRole("button",{name:"Unavailable example"})).toBeDisabled()}},o={args:{actionButtons:void 0}},r={args:{title:"Develop and compare a complete collection of product concepts",description:"This longer explanation exercises natural wrapping without prescribing a product-specific route, request, authorization rule or success message."}},a={parameters:{docs:{description:{story:"Centered content frame → title and description → explicit action group OR authored early-access footer. The landing CSS file owns layout tokens; Button/Typography/Separator own their nested styles."}}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:"{}",...t.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
