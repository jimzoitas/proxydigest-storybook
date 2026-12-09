import{j as t}from"./iframe-BUDaFdQ9.js";/* empty css                      */import{R as w,M as f,E as D,D as v,a as x}from"./RegenerateHint-tHG-txxb.js";import"./preload-helper-PPVm8Dsz.js";import"./button-BdoyRlhu.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-CGyEd-P5.js";import"./useRender-CwM6MYf9.js";import"./useRenderElement-Cjfvgsqw.js";import"./Indicator-BgWL7nch.js";import"./cn-a2cGjBH1.js";import"./Button-DLUvr9-p.js";import"./useButton-DVqP3gGh.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-DcSnwA-s.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-DfpSPmVe.js";import"./createLucideIcon-hX0SH0rq.js";import"./Typography-C2fQphel.js";import"./tooltip-C9nw5F6K.js";/* empty css                 */import"./overlay-anchored-CwvDgLWT.js";import"./numeric-defaults-CmUSL4q5.js";import"./TooltipProvider-D4JVa9kp.js";import"./ReactStore-C-kVFQO4.js";import"./index-BvkMOXB4.js";import"./index-D3vewdwn.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-BXnykhF_.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-CPKFAday.js";import"./with-selector-DyP5kNBn.js";import"./FloatingRootStore-BYBzGxjs.js";import"./useOpenChangeComplete-RagWl_mZ.js";import"./useAnimationFrame-B7gpASwr.js";import"./useOnMount-Ce7taJXD.js";import"./useTimeout-BvA7dCdn.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-scHsS7mF.js";import"./store-CXvyP9Yz.js";import"./useValueAsRef-DtFihlBQ.js";import"./useBaseUiId-BGg-IntV.js";import"./safePolygon-DJg6BQvo.js";import"./useFocus-DkymAfw3.js";import"./usePopupHandleStore-hfPTFmJt.js";import"./FloatingPortalLite-BoH-ft_-.js";import"./usePositioner-D7_Mcxsj.js";import"./DirectionContext-B3MjGDN7.js";import"./as-child-button-CK_zDycv.js";import"./overlay-events-CaGwGaKl.js";/* empty css                            */import"./PopoverPopup-VowD_vjg.js";import"./useTriggerFocusGuards-BHWIJxHs.js";import"./useOpenInteractionType-WH1NNcbU.js";import"./useValueChanged-BnT54ixY.js";import"./inertValue-BtABreOZ.js";import"./useTriggerSwitchTransition-Bcc9TCAI.js";import"./useAnchoredPopupScrollLock-ZY4-FU2c.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-CLj3OxlE.js";import"./PreviewCardPopup-Bvdhiva1.js";import"./use-group-length-Cv0swqMR.js";import"./index-C6spud9v.js";import"./trackPosthogEvent-CH_SOfgO.js";import"./store-tIPrRwUW.js";import"./index-BQtWxsvZ.js";import"./helpers-CYcTbJJP.js";import"./constants-_pE4wszD.js";import"./format-D17hqlaK.js";import"./enums-crc2hagg.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-3eUY3LP0.js";import"./scale-DaRvixzY.js";import"./flask-conical-BlvIOF9q.js";import"./square-pen-3BELg447.js";import"./index-CCYBOcyi.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-BXH8ZiiK.js";import"./useTranslation-DUERVs_D.js";import"./triangle-alert-D4aFUKO5.js";import"./x-CTaAtTan.js";import"./tooltip-core-C8wL8aqB.js";import"./badge-DkHtkvi5.js";const{expect:a,userEvent:I,within:i}=__STORYBOOK_MODULE_TEST__,k=[{code:"missing_density",name:"Missing density",description:"No density is stored for this ingredient.",affectedResources:[{resourceType:"ingredient",resourceId:12,resourceName:"Oat flour"}]}];function y({empty:e,dismissible:s,showDetails:b,hasDensity:h,volumeUnit:B,estimated:E,showRegenerate:T}){const g=e?[]:k;return t.jsxs("div",{className:"pf-story-data-quality-examples",children:[t.jsx(x,{disclaimers:g,dismissible:s,showDetails:b}),t.jsxs("div",{className:"pf-story-comfortable-toolbar",children:[t.jsx("span",{children:"Oat flour — 20 mL"}),t.jsx(v,{disclaimers:g}),t.jsx(f,{hasDensity:h==="unknown"?void 0:h==="available",isVolumeUnit:B}),E&&t.jsx(D,{})]}),t.jsx(w,{show:T})]})}const ot={title:"Components/Feedback/Data Quality",component:y,subcomponents:{DisclaimerBanner:x,DisclaimerIndicator:v,EstimatedBadge:D,MissingDensityMarker:f,RegenerateHint:w},tags:["autodocs"],args:{empty:!1,dismissible:!0,showDetails:!1,hasDensity:"missing",volumeUnit:!0,estimated:!0,showRegenerate:!0},argTypes:{hasDensity:{control:"inline-radio",options:["missing","available","unknown"]}},parameters:{docs:{description:{component:"Actual disclaimer and density indicators. DisclaimerBanner accepts the backend Disclaimer[] shape, optional title/description, dismissible (default true), showDetails (default false), and optional dismissKey. With a resource key, dismissal is scoped in sessionStorage to the disclaimer fingerprint; changed resource/gaps reappear. Without a key this fixture dismisses only in memory. Empty input renders no banner/indicator. The compact indicator and estimated badge expose their tooltip by keyboard focus. MissingDensityMarker renders only when hasDensity is explicitly false AND isVolumeUnit=true; unknown never invents a warning. EstimatedBadge supports a tooltip override. RegenerateHint is informational and conditional on show, not an action. Hosts select relevant server disclaimers and own calculations/regeneration; fixtures do not certify calculated nutrition or execute AI requests. Dismissal retains the product analytics event."}}},render:e=>t.jsx(y,{...e})},r={},n={args:{showDetails:!0}},o={play:async({canvasElement:e})=>{const s=i(e);await I.click(s.getByTestId("disclaimer-banner-dismiss")),await a(s.queryByRole("alert")).not.toBeInTheDocument()}},m={args:{dismissible:!1},play:async({canvasElement:e})=>{await a(i(e).queryByTestId("disclaimer-banner-dismiss")).not.toBeInTheDocument()}},c={args:{hasDensity:"unknown"},play:async({canvasElement:e})=>{await a(i(e).queryByTestId("missing-density-marker")).not.toBeInTheDocument()}},p={args:{volumeUnit:!1},play:async({canvasElement:e})=>{await a(i(e).queryByTestId("missing-density-marker")).not.toBeInTheDocument()}},l={args:{empty:!0,estimated:!1,showRegenerate:!1,hasDensity:"available"},play:async({canvasElement:e})=>{await a(i(e).queryByRole("alert")).not.toBeInTheDocument()}},d={play:async({canvasElement:e})=>{const s=i(e).getByTestId("disclaimer-indicator");s.focus(),await a(s).toHaveFocus(),await a(s).toHaveAccessibleName()}},u={render:e=>t.jsxs("div",{className:"pf-story-stack",children:[t.jsxs("ol",{children:[t.jsx("li",{children:"Summary banner announces a server data gap."}),t.jsx("li",{children:"Optional authored detail list identifies affected resources."}),t.jsx("li",{children:"Row indicators explain local warning/estimate conditions."}),t.jsx("li",{children:"Regeneration hint remains informational; the host owns the action."})]}),t.jsx(y,{...e})]})};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    showDetails: true
  }
}`,...n.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement
  }) => {
    const c = within(canvasElement);
    await userEvent.click(c.getByTestId("disclaimer-banner-dismiss"));
    await expect(c.queryByRole("alert")).not.toBeInTheDocument();
  }
}`,...o.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    dismissible: false
  },
  play: async ({
    canvasElement
  }) => {
    await expect(within(canvasElement).queryByTestId("disclaimer-banner-dismiss")).not.toBeInTheDocument();
  }
}`,...m.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    hasDensity: "unknown"
  },
  play: async ({
    canvasElement
  }) => {
    await expect(within(canvasElement).queryByTestId("missing-density-marker")).not.toBeInTheDocument();
  }
}`,...c.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    volumeUnit: false
  },
  play: async ({
    canvasElement
  }) => {
    await expect(within(canvasElement).queryByTestId("missing-density-marker")).not.toBeInTheDocument();
  }
}`,...p.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    empty: true,
    estimated: false,
    showRegenerate: false,
    hasDensity: "available"
  },
  play: async ({
    canvasElement
  }) => {
    await expect(within(canvasElement).queryByRole("alert")).not.toBeInTheDocument();
  }
}`,...l.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement
  }) => {
    const indicator = within(canvasElement).getByTestId("disclaimer-indicator");
    indicator.focus();
    await expect(indicator).toHaveFocus();
    await expect(indicator).toHaveAccessibleName();
  }
}`,...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  render: args => <div className="pf-story-stack">
      <ol>
        <li>Summary banner announces a server data gap.</li>
        <li>Optional authored detail list identifies affected resources.</li>
        <li>Row indicators explain local warning/estimate conditions.</li>
        <li>
          Regeneration hint remains informational; the host owns the action.
        </li>
      </ol>
      <DataQualityExample {...args} />
    </div>
}`,...u.parameters?.docs?.source}}};const mt=["Playground","Details","Dismiss","NonDismissible","UnknownDensity","MassUnit","Empty","KeyboardIndicator","Anatomy"];export{u as Anatomy,n as Details,o as Dismiss,l as Empty,d as KeyboardIndicator,p as MassUnit,m as NonDismissible,r as Playground,c as UnknownDensity,mt as __namedExportsOrder,ot as default};
