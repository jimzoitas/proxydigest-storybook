import{r as m,j as t}from"./iframe-BPqeFqF_.js";/* empty css                      */import{R as p,a as d,b as u}from"./reasoning-markdown-Bb9_cQ8z.js";import{B as g}from"./button-CY8j4oTw.js";import"./preload-helper-PPVm8Dsz.js";import"./ai-markdown-I0aDRaqW.js";/* empty css                 */import"./marked.esm-B5D8JARp.js";import"./table-cell-sizing-8GIsY5S7.js";import"./source-basic-B8wUm2ga.js";import"./source-DRffTr1f.js";import"./hover-card-CyAi-9AY.js";import"./code-block-DOTtZ7ca.js";import"./index-8G61PpGJ.js";import"./index-D-ztsl9H.js";import"./chevron-right-Cjk-HvYK.js";import"./index-BpNx_jOG.js";import"./index-Cz7Nj1NY.js";import"./collapsible-Clx_FpOz.js";import"./useCollapsiblePanel-By72snYP.js";import"./aiAssistant.selectors-D08BcPCy.js";import"./Indicator-D-WhyHdK.js";import"./loader-circle-Di0UvZN9.js";const{expect:l,userEvent:c,within:x}=__STORYBOOK_MODULE_TEST__;function h(n){const[e,a]=m.useState(n.open);return m.useEffect(()=>a(n.open),[n.open]),t.jsxs("div",{className:"pf-story-contained-grid",children:[t.jsxs(p,{open:e,onOpenChange:a,isStreaming:n.isStreaming,children:[t.jsx(d,{children:"Response explanation"}),t.jsx(u,{markdown:n.markdown,children:n.content})]}),t.jsx("output",{"aria-label":"Disclosure state",children:e?"Expanded":"Collapsed"}),t.jsx(g,{variant:"outline",onClick:()=>a(n.open),children:"Reset example"})]})}const I={title:"Components/ProxyAI/Reasoning Disclosure",id:"components-ai-conversation-reasoning-disclosure",component:h,tags:["autodocs"],args:{open:!1,markdown:!0,content:"**User-facing rationale:** compare sweetness and texture against the stated constraints.",isStreaming:!1},argTypes:{open:{control:"boolean"},markdown:{control:"boolean"},content:{control:"text"},isStreaming:{control:"boolean"}},parameters:{docs:{description:{component:"Reasoning uses open/onOpenChange for controlled disclosure, or internal state when open is omitted. isStreaming automatically opens/closes only the uncontrolled version. ReasoningTrigger supplies the toggle; ReasoningContent supports markdown, contentClassName and HTML props. The playground deliberately controls open, so its control updates live; it does not simulate model reasoning. Supply a user-facing explanation or progress summary. Content remains authored by the host, and stream lifecycle is not a backend connection."}}}},o={play:async({canvasElement:n})=>{const e=x(n),a=e.getByRole("button",{name:"Response explanation"});await c.click(a),await l(e.getByLabelText("Disclosure state")).toHaveTextContent("Expanded"),await c.keyboard("{Enter}"),await l(e.getByLabelText("Disclosure state")).toHaveTextContent("Collapsed")}},s={args:{open:!0}},r={args:{open:!0,markdown:!1,content:"A concise explanation supplied by the host."}},i={render:function(){const[e,a]=m.useState(!1);return t.jsxs("div",{className:"pf-story-grid",children:[t.jsx(g,{onClick:()=>a(y=>!y),children:e?"Finish local stream":"Start local stream"}),t.jsxs(p,{isStreaming:e,children:[t.jsx(d,{children:"Response explanation"}),t.jsx(u,{children:"Local progress summary; no model request."})]}),t.jsx("output",{children:e?"Streaming":"Idle"})]})},play:async({canvasElement:n})=>{const e=x(n);await c.click(e.getByRole("button",{name:"Start local stream"})),await l(e.getByRole("button",{name:"Finish local stream"})).toBeVisible(),await c.click(e.getByRole("button",{name:"Finish local stream"})),await l(e.getByRole("button",{name:"Start local stream"})).toBeVisible()}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
}`,...o.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    open: true
  }
}`,...s.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    open: true,
    markdown: false,
    content: "A concise explanation supplied by the host."
  }
}`,...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
}`,...i.parameters?.docs?.source}}};const q=["Playground","Expanded","PlainText","UncontrolledStreaming"];export{s as Expanded,r as PlainText,o as Playground,i as UncontrolledStreaming,q as __namedExportsOrder,I as default};
