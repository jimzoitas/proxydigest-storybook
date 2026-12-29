import{j as t}from"./iframe-CNVk05ev.js";/* empty css                      */import{R as w,M as f,E as D,D as v,a as x}from"./RegenerateHint-dk_wm7DO.js";import"./preload-helper-PPVm8Dsz.js";import"./button-BtHiq6VA.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-CHJdZgBp.js";import"./useRender-xI2v_R8i.js";import"./useRenderElement-C3oiV3Lt.js";import"./Indicator-BQQrGc4-.js";import"./cn-a2cGjBH1.js";import"./Button-CPlIArzV.js";import"./useButton-RLglVp_8.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-DncXQ2c0.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-BFAtghjj.js";import"./createLucideIcon-CymEKIZ2.js";import"./Typography-BMQmKkt7.js";import"./tooltip-DHf0csLk.js";/* empty css                 */import"./overlay-anchored-CPhJNKfa.js";import"./numeric-defaults-Da8AK_45.js";import"./TooltipProvider-D88fnPqN.js";import"./ReactStore-JaBLiq9S.js";import"./index-asGjuM_1.js";import"./index-BrbJGfxj.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-DCvkCt1e.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-CFjLpPjq.js";import"./with-selector-DUF-7SYK.js";import"./FloatingRootStore-DvfUgXI-.js";import"./useOpenChangeComplete-Dxh-pxEK.js";import"./useAnimationFrame-DYt4eGUt.js";import"./useOnMount-08PxQn4d.js";import"./useTimeout-BcjLjXEA.js";import"./useTransitionStatus-B-Br6Ix3.js";import"./store-DcJn2wu0.js";import"./useValueAsRef-DCQrAozy.js";import"./useBaseUiId-BdZS57dr.js";import"./safePolygon-C1UqxPfU.js";import"./useFocus-DiHNwWBW.js";import"./usePopupHandleStore-BXMap63F.js";import"./FloatingPortalLite-DQ7YOJqW.js";import"./usePositioner-BowM8dF1.js";import"./DirectionContext-Chvrk3Jq.js";import"./as-child-button-D-7guWCH.js";import"./overlay-events-Cu6kMwSt.js";/* empty css                            */import"./PopoverPopup-BQUBGMKT.js";import"./useTriggerFocusGuards-CK24rg0L.js";import"./useOpenInteractionType-XFdzyOwu.js";import"./useValueChanged-vg2kxIjn.js";import"./inertValue-BDqJrDqD.js";import"./useTriggerSwitchTransition-BexG1reV.js";import"./useAnchoredPopupScrollLock-BQsNgZjX.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-C5eQSEuV.js";import"./PreviewCardPopup-D_b4FSr_.js";import"./use-group-length-DMnAGYAT.js";import"./index-C6spud9v.js";import"./trackPosthogEvent-BV4OwQ85.js";import"./store-Cwk9A47i.js";import"./index-BQtWxsvZ.js";import"./helpers-BArHkRgP.js";import"./constants-_pE4wszD.js";import"./format-D69T2INk.js";import"./enums-ClCUUhEB.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-DsfCBzFm.js";import"./scale-ClShOkve.js";import"./flask-conical-T-m0_5E4.js";import"./square-pen-BtiTZbcQ.js";import"./index-a_EX0ea4.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";import"./useTranslation-CnqmMGMS.js";import"./triangle-alert-B7YCHs9H.js";import"./x-B6MDocRq.js";import"./tooltip-core-BMQDqxFK.js";import"./badge-CURZOWjD.js";const{expect:a,userEvent:I,within:i}=__STORYBOOK_MODULE_TEST__,k=[{code:"missing_density",name:"Missing density",description:"No density is stored for this ingredient.",affectedResources:[{resourceType:"ingredient",resourceId:12,resourceName:"Oat flour"}]}];function y({empty:e,dismissible:s,showDetails:b,hasDensity:h,volumeUnit:B,estimated:E,showRegenerate:T}){const g=e?[]:k;return t.jsxs("div",{className:"pf-story-data-quality-examples",children:[t.jsx(x,{disclaimers:g,dismissible:s,showDetails:b}),t.jsxs("div",{className:"pf-story-comfortable-toolbar",children:[t.jsx("span",{children:"Oat flour — 20 mL"}),t.jsx(v,{disclaimers:g}),t.jsx(f,{hasDensity:h==="unknown"?void 0:h==="available",isVolumeUnit:B}),E&&t.jsx(D,{})]}),t.jsx(w,{show:T})]})}const ot={title:"Components/Feedback/Data Quality",component:y,subcomponents:{DisclaimerBanner:x,DisclaimerIndicator:v,EstimatedBadge:D,MissingDensityMarker:f,RegenerateHint:w},tags:["autodocs"],args:{empty:!1,dismissible:!0,showDetails:!1,hasDensity:"missing",volumeUnit:!0,estimated:!0,showRegenerate:!0},argTypes:{hasDensity:{control:"inline-radio",options:["missing","available","unknown"]}},parameters:{docs:{description:{component:"Actual disclaimer and density indicators. DisclaimerBanner accepts the backend Disclaimer[] shape, optional title/description, dismissible (default true), showDetails (default false), and optional dismissKey. With a resource key, dismissal is scoped in sessionStorage to the disclaimer fingerprint; changed resource/gaps reappear. Without a key this fixture dismisses only in memory. Empty input renders no banner/indicator. The compact indicator and estimated badge expose their tooltip by keyboard focus. MissingDensityMarker renders only when hasDensity is explicitly false AND isVolumeUnit=true; unknown never invents a warning. EstimatedBadge supports a tooltip override. RegenerateHint is informational and conditional on show, not an action. Hosts select relevant server disclaimers and own calculations/regeneration; fixtures do not certify calculated nutrition or execute AI requests. Dismissal retains the product analytics event."}}},render:e=>t.jsx(y,{...e})},r={},n={args:{showDetails:!0}},o={play:async({canvasElement:e})=>{const s=i(e);await I.click(s.getByTestId("disclaimer-banner-dismiss")),await a(s.queryByRole("alert")).not.toBeInTheDocument()}},m={args:{dismissible:!1},play:async({canvasElement:e})=>{await a(i(e).queryByTestId("disclaimer-banner-dismiss")).not.toBeInTheDocument()}},c={args:{hasDensity:"unknown"},play:async({canvasElement:e})=>{await a(i(e).queryByTestId("missing-density-marker")).not.toBeInTheDocument()}},p={args:{volumeUnit:!1},play:async({canvasElement:e})=>{await a(i(e).queryByTestId("missing-density-marker")).not.toBeInTheDocument()}},l={args:{empty:!0,estimated:!1,showRegenerate:!1,hasDensity:"available"},play:async({canvasElement:e})=>{await a(i(e).queryByRole("alert")).not.toBeInTheDocument()}},d={play:async({canvasElement:e})=>{const s=i(e).getByTestId("disclaimer-indicator");s.focus(),await a(s).toHaveFocus(),await a(s).toHaveAccessibleName()}},u={render:e=>t.jsxs("div",{className:"pf-story-stack",children:[t.jsxs("ol",{children:[t.jsx("li",{children:"Summary banner announces a server data gap."}),t.jsx("li",{children:"Optional authored detail list identifies affected resources."}),t.jsx("li",{children:"Row indicators explain local warning/estimate conditions."}),t.jsx("li",{children:"Regeneration hint remains informational; the host owns the action."})]}),t.jsx(y,{...e})]})};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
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
