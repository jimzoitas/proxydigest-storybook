import{j as t}from"./iframe-DrVHGQTi.js";/* empty css                      */import{R as w,M as f,E as D,D as v,a as x}from"./RegenerateHint-BbKGO8oq.js";import"./preload-helper-PPVm8Dsz.js";import"./button-CYjpxHdo.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-Dw7NhugM.js";import"./useRender-D3zMH--z.js";import"./useRenderElement-BqAFaMvb.js";import"./Indicator-DqHMp9rr.js";import"./cn-a2cGjBH1.js";import"./Button-BoxyJSz5.js";import"./useButton-CqohSufa.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-DdFFTorP.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-Car49W5z.js";import"./createLucideIcon-DOHvgQcE.js";import"./Typography-s08sRD9L.js";import"./tooltip-nH3XgRbH.js";/* empty css                 */import"./overlay-anchored-CdznZBWr.js";import"./numeric-defaults-BBH2NAi5.js";import"./TooltipProvider-7eSmx_le.js";import"./ReactStore-CGIy5z1j.js";import"./index-Bn9Vl61y.js";import"./index-2KtG9tYN.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-KXV5NgUz.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-wqCX8BAK.js";import"./with-selector-BsU0TJXl.js";import"./FloatingRootStore-CS2Smsa1.js";import"./useOpenChangeComplete-wVZLChxe.js";import"./useAnimationFrame-DtCf9y7L.js";import"./useOnMount-8SjbiXHe.js";import"./useTimeout-Pvs290cT.js";import"./useTransitionStatus-S3jYX3vo.js";import"./store-C-5NtYCD.js";import"./useValueAsRef-C9D_JNRH.js";import"./useBaseUiId-VOMxHd2G.js";import"./safePolygon-ADcfes9t.js";import"./useFocus-B8246p3u.js";import"./usePopupHandleStore-DU0r-Jfs.js";import"./FloatingPortalLite-CHvXxFeg.js";import"./usePositioner-BrPzx-k6.js";import"./DirectionContext-D6QFpV7Y.js";import"./as-child-button-2wbbf7qn.js";import"./overlay-events-mEX6qcm0.js";/* empty css                            */import"./PopoverPopup-CDqW_5pp.js";import"./useTriggerFocusGuards-CgFtDggW.js";import"./useOpenInteractionType-B6jBe0vo.js";import"./useValueChanged-BmzHuZ4_.js";import"./inertValue-Bc_Hv35y.js";import"./useTriggerSwitchTransition-BBcyvB_A.js";import"./useAnchoredPopupScrollLock-BKM9uPIi.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-VyjNHP31.js";import"./PreviewCardPopup-vlakBo-r.js";import"./use-group-length-CtbKSwJU.js";import"./index-C6spud9v.js";import"./trackPosthogEvent-B-0jWZg4.js";import"./store-DIQk8nml.js";import"./index-BQtWxsvZ.js";import"./helpers-TgwPqAnF.js";import"./constants-_pE4wszD.js";import"./format-D69T2INk.js";import"./enums-D4GnoI15.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-CR4ckp3Q.js";import"./scale-CCS5SWI6.js";import"./flask-conical-DW0OfZ9m.js";import"./square-pen-DiLnGk8k.js";import"./index-CgfeL2VK.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";import"./useTranslation-CFIUwX0u.js";import"./triangle-alert-BMy4CBQe.js";import"./x-DHGNFufk.js";import"./tooltip-core-wze97MaV.js";import"./badge-BAxIYhkf.js";const{expect:a,userEvent:I,within:i}=__STORYBOOK_MODULE_TEST__,k=[{code:"missing_density",name:"Missing density",description:"No density is stored for this ingredient.",affectedResources:[{resourceType:"ingredient",resourceId:12,resourceName:"Oat flour"}]}];function y({empty:e,dismissible:s,showDetails:b,hasDensity:h,volumeUnit:B,estimated:E,showRegenerate:T}){const g=e?[]:k;return t.jsxs("div",{className:"pf-story-data-quality-examples",children:[t.jsx(x,{disclaimers:g,dismissible:s,showDetails:b}),t.jsxs("div",{className:"pf-story-comfortable-toolbar",children:[t.jsx("span",{children:"Oat flour — 20 mL"}),t.jsx(v,{disclaimers:g}),t.jsx(f,{hasDensity:h==="unknown"?void 0:h==="available",isVolumeUnit:B}),E&&t.jsx(D,{})]}),t.jsx(w,{show:T})]})}const ot={title:"Components/Feedback/Data Quality",component:y,subcomponents:{DisclaimerBanner:x,DisclaimerIndicator:v,EstimatedBadge:D,MissingDensityMarker:f,RegenerateHint:w},tags:["autodocs"],args:{empty:!1,dismissible:!0,showDetails:!1,hasDensity:"missing",volumeUnit:!0,estimated:!0,showRegenerate:!0},argTypes:{hasDensity:{control:"inline-radio",options:["missing","available","unknown"]}},parameters:{docs:{description:{component:"Actual disclaimer and density indicators. DisclaimerBanner accepts the backend Disclaimer[] shape, optional title/description, dismissible (default true), showDetails (default false), and optional dismissKey. With a resource key, dismissal is scoped in sessionStorage to the disclaimer fingerprint; changed resource/gaps reappear. Without a key this fixture dismisses only in memory. Empty input renders no banner/indicator. The compact indicator and estimated badge expose their tooltip by keyboard focus. MissingDensityMarker renders only when hasDensity is explicitly false AND isVolumeUnit=true; unknown never invents a warning. EstimatedBadge supports a tooltip override. RegenerateHint is informational and conditional on show, not an action. Hosts select relevant server disclaimers and own calculations/regeneration; fixtures do not certify calculated nutrition or execute AI requests. Dismissal retains the product analytics event."}}},render:e=>t.jsx(y,{...e})},r={},n={args:{showDetails:!0}},o={play:async({canvasElement:e})=>{const s=i(e);await I.click(s.getByTestId("disclaimer-banner-dismiss")),await a(s.queryByRole("alert")).not.toBeInTheDocument()}},m={args:{dismissible:!1},play:async({canvasElement:e})=>{await a(i(e).queryByTestId("disclaimer-banner-dismiss")).not.toBeInTheDocument()}},c={args:{hasDensity:"unknown"},play:async({canvasElement:e})=>{await a(i(e).queryByTestId("missing-density-marker")).not.toBeInTheDocument()}},p={args:{volumeUnit:!1},play:async({canvasElement:e})=>{await a(i(e).queryByTestId("missing-density-marker")).not.toBeInTheDocument()}},l={args:{empty:!0,estimated:!1,showRegenerate:!1,hasDensity:"available"},play:async({canvasElement:e})=>{await a(i(e).queryByRole("alert")).not.toBeInTheDocument()}},d={play:async({canvasElement:e})=>{const s=i(e).getByTestId("disclaimer-indicator");s.focus(),await a(s).toHaveFocus(),await a(s).toHaveAccessibleName()}},u={render:e=>t.jsxs("div",{className:"pf-story-stack",children:[t.jsxs("ol",{children:[t.jsx("li",{children:"Summary banner announces a server data gap."}),t.jsx("li",{children:"Optional authored detail list identifies affected resources."}),t.jsx("li",{children:"Row indicators explain local warning/estimate conditions."}),t.jsx("li",{children:"Regeneration hint remains informational; the host owns the action."})]}),t.jsx(y,{...e})]})};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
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
