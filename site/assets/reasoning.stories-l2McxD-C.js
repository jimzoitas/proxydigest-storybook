import{r as l,j as o}from"./iframe-DPQBYHbS.js";/* empty css                      */import{R as c,a as d,b as u}from"./reasoning-markdown-BqOAzkYv.js";import{B as g}from"./button-uf4HFxZF.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./ai-markdown-CWNSaBv2.js";/* empty css                 */import"./marked.esm-B5D8JARp.js";import"./constants-_pE4wszD.js";import"./table-cell-sizing-quHNRlmD.js";import"./source-basic-CLJWpWoW.js";import"./source-WDML7Asz.js";import"./numeric-defaults-BeRM348_.js";import"./hover-card-CmcAU77s.js";/* empty css                 */import"./overlay-anchored-DF307_MO.js";import"./slot-C6zjB93T.js";import"./useRender-D3cwkaeR.js";import"./useRenderElement-qZWeweWk.js";import"./TooltipProvider-CCiW8D64.js";import"./ReactStore-gcuiBSpP.js";import"./index-DqjgsOZ5.js";import"./index-BXwVUhMj.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-DDHw2apc.js";import"./useIsoLayoutEffect-D322mWzZ.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-Cr9sL6qu.js";import"./with-selector-DZhe0Sid.js";import"./FloatingRootStore-D1idC2ml.js";import"./useOpenChangeComplete-CmvsLXTW.js";import"./useAnimationFrame-wjsbGGwh.js";import"./useOnMount-BEW4WygX.js";import"./useTimeout-CCs1BOoq.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-CRt7gWQj.js";import"./store-D0vkS8d2.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-DyCRRm18.js";import"./useBaseUiId-rGMvcBCx.js";import"./safePolygon-DK0Oaj4M.js";import"./useFocus-CUoReag_.js";import"./usePopupHandleStore-4SqmwM2W.js";import"./FloatingPortalLite-DAmhtDjD.js";import"./usePositioner-ESg4d9HL.js";import"./DirectionContext-DK6fXPio.js";import"./as-child-button-CIZP673z.js";import"./overlay-events-sOUeP5Nf.js";/* empty css                            */import"./PopoverPopup-CTU6p0kT.js";import"./useButton-MxsuoZcf.js";import"./useTriggerFocusGuards-BOz5I_K-.js";import"./useOpenInteractionType-B2xHwNd1.js";import"./useValueChanged-Cb_wXTrx.js";import"./inertValue-DwC0a_SH.js";import"./useTriggerSwitchTransition-DIkVRxnh.js";import"./useAnchoredPopupScrollLock-DqEn3KRR.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-b6EqxUjk.js";import"./PreviewCardPopup-CH4LWQpu.js";import"./use-group-length-BfrcpaLC.js";import"./store-k3MF-yda.js";import"./index-BQtWxsvZ.js";import"./helpers-qhVOfkb6.js";import"./format-D69T2INk.js";import"./enums-5XPm5usM.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-ux4sm9Fu.js";import"./createLucideIcon-C57e4lWF.js";import"./scale-z6P33UiR.js";import"./flask-conical-1JWWgoaN.js";import"./square-pen-B7QBPpk1.js";import"./index-BUIuhi0E.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";import"./Typography-C2RoKKTC.js";import"./tooltip-OxGAM-we.js";import"./code-block-BeqC0vPX.js";import"./bundle-full-KU5bP7Fq.js";import"./index-ByhRK_9F.js";import"./index-2ma4wKeH.js";import"./popover-BzQeIjav.js";import"./useTranslation-C4Iz2PKQ.js";import"./chevron-right-FZJDr-Ea.js";import"./index-0dO6eipm.js";import"./index-Ceh9xRTK.js";import"./collapsible-BkrSGyY6.js";import"./CollapsiblePanel-_RTFf_3t.js";import"./useCollapsiblePanel-CrlenT6r.js";import"./useControlled-DzqfvdpJ.js";import"./chevron-down-B0CjPuFG.js";import"./aiAssistant.selectors-BbCY14VR.js";import"./index-B8k91cqS.js";import"./Indicator-dszcsP0G.js";import"./Button-0T4sRzOK.js";import"./loader-circle-C_pw7FGh.js";const{expect:m,userEvent:p,within:x}=__STORYBOOK_MODULE_TEST__;function h(e){const[t,n]=l.useState(e.open);return l.useEffect(()=>n(e.open),[e.open]),o.jsxs("div",{className:"pf-story-contained-grid",children:[o.jsxs(c,{open:t,onOpenChange:n,isStreaming:e.isStreaming,children:[o.jsx(d,{children:"Response explanation"}),o.jsx(u,{markdown:e.markdown,children:e.content})]}),o.jsx("output",{"aria-label":"Disclosure state",children:t?"Expanded":"Collapsed"}),o.jsx(g,{variant:"outline",onClick:()=>n(e.open),children:"Reset example"})]})}const ue={title:"Components/ProxyAI/Reasoning Disclosure",id:"components-ai-conversation-reasoning-disclosure",component:h,tags:["autodocs"],args:{open:!1,markdown:!0,content:"**User-facing rationale:** compare sweetness and texture against the stated constraints.",isStreaming:!1},argTypes:{open:{control:"boolean"},markdown:{control:"boolean"},content:{control:"text"},isStreaming:{control:"boolean"}},parameters:{docs:{description:{component:"Reasoning uses open/onOpenChange for controlled disclosure, or internal state when open is omitted. isStreaming automatically opens/closes only the uncontrolled version. ReasoningTrigger supplies the toggle; ReasoningContent supports markdown, contentClassName and HTML props. The playground deliberately controls open, so its control updates live; it does not simulate model reasoning. Supply a user-facing explanation or progress summary. Content remains authored by the host, and stream lifecycle is not a backend connection."}}}},r={play:async({canvasElement:e})=>{const t=x(e),n=t.getByRole("button",{name:"Response explanation"});await p.click(n),await m(t.getByLabelText("Disclosure state")).toHaveTextContent("Expanded"),await p.keyboard("{Enter}"),await m(t.getByLabelText("Disclosure state")).toHaveTextContent("Collapsed")}},a={args:{open:!0}},i={args:{open:!0,markdown:!1,content:"A concise explanation supplied by the host."}},s={render:function(){const[t,n]=l.useState(!1);return o.jsxs("div",{className:"pf-story-grid",children:[o.jsx(g,{onClick:()=>n(y=>!y),children:t?"Finish local stream":"Start local stream"}),o.jsxs(c,{isStreaming:t,children:[o.jsx(d,{children:"Response explanation"}),o.jsx(u,{children:"Local progress summary; no model request."})]}),o.jsx("output",{children:t?"Streaming":"Idle"})]})},play:async({canvasElement:e})=>{const t=x(e);await p.click(t.getByRole("button",{name:"Start local stream"})),await m(t.getByRole("button",{name:"Finish local stream"})).toBeVisible(),await p.click(t.getByRole("button",{name:"Finish local stream"})),await m(t.getByRole("button",{name:"Start local stream"})).toBeVisible()}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement
  }) => {
    const c = within(canvasElement);
    const trigger = c.getByRole("button", {
      name: "Response explanation"
    });
    await userEvent.click(trigger);
    await expect(c.getByLabelText("Disclosure state")).toHaveTextContent("Expanded");
    await userEvent.keyboard("{Enter}");
    await expect(c.getByLabelText("Disclosure state")).toHaveTextContent("Collapsed");
  }
}`,...r.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    open: true
  }
}`,...a.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    open: true,
    markdown: false,
    content: "A concise explanation supplied by the host."
  }
}`,...i.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  render: function Streaming() {
    const [streaming, setStreaming] = useState(false);
    return <div className="pf-story-grid">
        <Button onClick={() => setStreaming(value => !value)}>
          {streaming ? "Finish local stream" : "Start local stream"}
        </Button>
        <Reasoning isStreaming={streaming}>
          <ReasoningTrigger>Response explanation</ReasoningTrigger>
          <ReasoningContent>
            Local progress summary; no model request.
          </ReasoningContent>
        </Reasoning>
        <output>{streaming ? "Streaming" : "Idle"}</output>
      </div>;
  },
  play: async ({
    canvasElement
  }) => {
    const c = within(canvasElement);
    await userEvent.click(c.getByRole("button", {
      name: "Start local stream"
    }));
    await expect(c.getByRole("button", {
      name: "Finish local stream"
    })).toBeVisible();
    await userEvent.click(c.getByRole("button", {
      name: "Finish local stream"
    }));
    await expect(c.getByRole("button", {
      name: "Start local stream"
    })).toBeVisible();
  }
}`,...s.parameters?.docs?.source}}};const ge=["Playground","Expanded","PlainText","UncontrolledStreaming"];export{a as Expanded,i as PlainText,r as Playground,s as UncontrolledStreaming,ge as __namedExportsOrder,ue as default};
