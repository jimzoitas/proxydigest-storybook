import{j as e}from"./iframe-D6k73QMm.js";import{c as y}from"./cn-M6QGW1UD.js";import{T as h}from"./telescope-AprEZlJa.js";import{F as p}from"./file-text-VKEF-2Wu.js";import{L as g}from"./lightbulb-DRGqT8lh.js";import"./preload-helper-PPVm8Dsz.js";import"./clsx-B-dksMZM.js";import"./createLucideIcon-52Hc16Tq.js";function a({children:i,variant:t,icon:n,className:u,...o}){return e.jsxs("span",{...o,className:y("pf-status-indicator",u),"data-variant":t,children:[n&&e.jsx(n,{className:"pf-status-indicator-icon","aria-hidden":"true",focusable:"false"}),e.jsx("span",{className:"pf-status-indicator-label",children:i})]})}a.__docgenInfo={description:"A quiet, noninteractive status label. Use Indicator for counts and dots.",methods:[],displayName:"StatusIndicator",props:{children:{required:!0,tsType:{name:"string"},description:"The translated label carries the meaning even without the icon or colour."},variant:{required:!0,tsType:{name:"union",raw:'"information" | "success" | "warning"',elements:[{name:"literal",value:'"information"'},{name:"literal",value:'"success"'},{name:"literal",value:'"warning"'}]},description:"A static Feedback tint. The host chooses how to map its values."},icon:{required:!1,tsType:{name:"LucideIcon"},description:"Optional decorative glyph beside the visible text."}}};const{expect:s,within:v}=__STORYBOOK_MODULE_TEST__,m={None:void 0,Lightbulb:g,FileText:p,Telescope:h},j={title:"Design System Package/StatusIndicator",component:a,tags:["autodocs"],parameters:{layout:"centered",controls:{include:["children","variant","glyph"]},docs:{description:{component:"Label a state or kind with a quiet Feedback tint. Supply translated text and an optional decorative icon. The label is ordinary text and stays outside the tab order. Use Indicator for counts or dots and Badge for removable labels. The Feedback status fills and text roles change with the theme."}}},render:({glyph:i="None",...t})=>e.jsx(a,{...t,icon:m[i]}),args:{variant:"warning",children:"Idea",glyph:"Lightbulb"},argTypes:{children:{control:"text"},variant:{control:"inline-radio",options:["warning","information","success"]},glyph:{name:"icon",control:"inline-radio",options:Object.keys(m)}}},c={},r={render:()=>e.jsxs("figure",{children:[e.jsx(a,{variant:"information",icon:p,children:"Brief"}),e.jsx("figcaption",{children:"1. Feedback fill · 2. Decorative icon · 3. Visible label"})]})},l={render:()=>e.jsxs("div",{children:[e.jsx(a,{variant:"warning",icon:g,children:"Idea"})," ",e.jsx(a,{variant:"information",icon:p,children:"Brief"})," ",e.jsx(a,{variant:"success",icon:h,children:"Opportunity"})]}),play:async({canvasElement:i})=>{const t=v(i),n=async u=>{const o=t.getByText(u);await s(o).toBeVisible(),await s(o.parentElement?.querySelector("svg")).toHaveAttribute("aria-hidden","true")};await n("Idea"),await n("Brief"),await n("Opportunity"),await s(t.queryByRole("button")).toBeNull(),await s(t.queryByRole("status")).toBeNull()}},d={args:{glyph:"None",variant:"success",children:"Ready"}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:"{}",...c.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  render: () => <figure>
      <StatusIndicator variant="information" icon={FileText}>
        Brief
      </StatusIndicator>
      <figcaption>
        1. Feedback fill · 2. Decorative icon · 3. Visible label
      </figcaption>
    </figure>
}`,...r.parameters?.docs?.source},description:{story:"The tinted pill encloses one decorative leading glyph and a visible label.",...r.parameters?.docs?.description}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <div>
      <StatusIndicator variant="warning" icon={Lightbulb}>
        Idea
      </StatusIndicator>{" "}
      <StatusIndicator variant="information" icon={FileText}>
        Brief
      </StatusIndicator>{" "}
      <StatusIndicator variant="success" icon={Telescope}>
        Opportunity
      </StatusIndicator>
    </div>,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const checkLabel = async (label: string) => {
      const text = canvas.getByText(label);
      await expect(text).toBeVisible();
      await expect(text.parentElement?.querySelector("svg")).toHaveAttribute("aria-hidden", "true");
    };
    await checkLabel("Idea");
    await checkLabel("Brief");
    await checkLabel("Opportunity");
    await expect(canvas.queryByRole("button")).toBeNull();
    await expect(canvas.queryByRole("status")).toBeNull();
  }
}`,...l.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    glyph: "None",
    variant: "success",
    children: "Ready"
  }
}`,...d.parameters?.docs?.source}}};const k=["Playground","Anatomy","InputKinds","WithoutIcon"];export{r as Anatomy,l as InputKinds,c as Playground,d as WithoutIcon,k as __namedExportsOrder,j as default};
