import{r as l,j as o}from"./iframe-C0FoCR23.js";/* empty css                      */import{R as c,a as d,b as u}from"./reasoning-markdown-BUOl2kE0.js";import{B as g}from"./button-CpRHoWvN.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./ai-markdown-zH7I-9Ht.js";/* empty css                 */import"./marked.esm-B5D8JARp.js";import"./constants-_pE4wszD.js";import"./table-cell-sizing-quHNRlmD.js";import"./source-basic-Dg0QOoHt.js";import"./source-AfuA8D3l.js";import"./numeric-defaults-RYMSUR0g.js";import"./hover-card-B529aeRU.js";/* empty css                 */import"./overlay-anchored-vvuTOg2T.js";import"./slot-qEagNQNu.js";import"./useRender-CHekLByJ.js";import"./useRenderElement-LdMBvxG8.js";import"./TooltipProvider-ojRlM9Jc.js";import"./ReactStore-C0Bt12Mg.js";import"./index-tTU760mz.js";import"./index-BPI728ZT.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-i4KFnwWP.js";import"./useIsoLayoutEffect-9Cz8U2Jd.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-D6ZIvLhH.js";import"./with-selector-CRj0LiTC.js";import"./FloatingRootStore-D6L7QTWB.js";import"./useOpenChangeComplete-tTqqSdGP.js";import"./useAnimationFrame-DckN7Ta8.js";import"./useOnMount-CjDUf5-J.js";import"./useTimeout-f5oL63Jw.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-ChjcFEAw.js";import"./store-DWB34Ue3.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-BZPVKsRP.js";import"./useBaseUiId-rxctyMXS.js";import"./safePolygon-OefaWxfa.js";import"./useFocus-Tw_aDOyg.js";import"./usePopupHandleStore-DSxjXeZP.js";import"./FloatingPortalLite-DGZvxhR_.js";import"./usePositioner-fwCiRTTv.js";import"./DirectionContext-ZGFRAgLY.js";import"./as-child-button-BUaBVQi6.js";import"./overlay-events-IRfI-WCh.js";/* empty css                            */import"./PopoverPopup-MKl54pH4.js";import"./useButton-B8ldOkwA.js";import"./useTriggerFocusGuards-0mqDESPO.js";import"./useOpenInteractionType-CVIWsn84.js";import"./useValueChanged-DCuN7M9F.js";import"./inertValue-BNwmayEt.js";import"./useTriggerSwitchTransition-Bd2D0eGd.js";import"./useAnchoredPopupScrollLock-DuNs-rIv.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-C3P40KXp.js";import"./PreviewCardPopup-AkOXIcyn.js";import"./use-group-length-_PFebIDN.js";import"./store-BDK1-5b1.js";import"./index-BQtWxsvZ.js";import"./helpers-tdbm-pLP.js";import"./format-D17hqlaK.js";import"./enums-Bwe1pWGY.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-CupbRBcr.js";import"./createLucideIcon-BP6UKf71.js";import"./scale-BN0HaMYm.js";import"./flask-conical-Bqz3AUiv.js";import"./square-pen-CPxQVqdb.js";import"./index-PGth53rt.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";import"./Typography-C5NXKEjp.js";import"./tooltip-8VSpfvKf.js";import"./code-block-DcWTw3ZG.js";import"./bundle-full-KU5bP7Fq.js";import"./index-ByhRK_9F.js";import"./index-2ma4wKeH.js";import"./popover-BD4IM8WC.js";import"./useTranslation-C0DSir4d.js";import"./chevron-right-BJblbOul.js";import"./index-B6AyWplJ.js";import"./index-DeCC7iiq.js";import"./collapsible-uezbJI3U.js";import"./CollapsiblePanel-Bj4bQys3.js";import"./useCollapsiblePanel-BVX9VHcb.js";import"./useControlled-DIziqihj.js";import"./chevron-down-C7kpSwJp.js";import"./aiAssistant.selectors-DdjtHRP4.js";import"./index-B8k91cqS.js";import"./Indicator-BXLSYbXG.js";import"./Button-CB3pVdVx.js";import"./loader-circle-B7E07ZtJ.js";const{expect:m,userEvent:p,within:x}=__STORYBOOK_MODULE_TEST__;function h(e){const[t,n]=l.useState(e.open);return l.useEffect(()=>n(e.open),[e.open]),o.jsxs("div",{className:"pf-story-contained-grid",children:[o.jsxs(c,{open:t,onOpenChange:n,isStreaming:e.isStreaming,children:[o.jsx(d,{children:"Response explanation"}),o.jsx(u,{markdown:e.markdown,children:e.content})]}),o.jsx("output",{"aria-label":"Disclosure state",children:t?"Expanded":"Collapsed"}),o.jsx(g,{variant:"outline",onClick:()=>n(e.open),children:"Reset example"})]})}const ue={title:"Components/ProxyAI/Reasoning Disclosure",id:"components-ai-conversation-reasoning-disclosure",component:h,tags:["autodocs"],args:{open:!1,markdown:!0,content:"**User-facing rationale:** compare sweetness and texture against the stated constraints.",isStreaming:!1},argTypes:{open:{control:"boolean"},markdown:{control:"boolean"},content:{control:"text"},isStreaming:{control:"boolean"}},parameters:{docs:{description:{component:"Reasoning uses open/onOpenChange for controlled disclosure, or internal state when open is omitted. isStreaming automatically opens/closes only the uncontrolled version. ReasoningTrigger supplies the toggle; ReasoningContent supports markdown, contentClassName and HTML props. The playground deliberately controls open, so its control updates live; it does not simulate model reasoning. Supply a user-facing explanation or progress summary. Content remains authored by the host, and stream lifecycle is not a backend connection."}}}},r={play:async({canvasElement:e})=>{const t=x(e),n=t.getByRole("button",{name:"Response explanation"});await p.click(n),await m(t.getByLabelText("Disclosure state")).toHaveTextContent("Expanded"),await p.keyboard("{Enter}"),await m(t.getByLabelText("Disclosure state")).toHaveTextContent("Collapsed")}},a={args:{open:!0}},i={args:{open:!0,markdown:!1,content:"A concise explanation supplied by the host."}},s={render:function(){const[t,n]=l.useState(!1);return o.jsxs("div",{className:"pf-story-grid",children:[o.jsx(g,{onClick:()=>n(y=>!y),children:t?"Finish local stream":"Start local stream"}),o.jsxs(c,{isStreaming:t,children:[o.jsx(d,{children:"Response explanation"}),o.jsx(u,{children:"Local progress summary; no model request."})]}),o.jsx("output",{children:t?"Streaming":"Idle"})]})},play:async({canvasElement:e})=>{const t=x(e);await p.click(t.getByRole("button",{name:"Start local stream"})),await m(t.getByRole("button",{name:"Finish local stream"})).toBeVisible(),await p.click(t.getByRole("button",{name:"Finish local stream"})),await m(t.getByRole("button",{name:"Start local stream"})).toBeVisible()}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
