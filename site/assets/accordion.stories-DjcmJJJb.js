import{j as e}from"./iframe-D0xNt0SJ.js";import{A as p,a as o,b as a,c as s}from"./accordion-BAt6NGa1.js";import{C as x,a as v,b as A,c as f}from"./card-ZSS-qmtU.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./chevron-right-sjPSr7cu.js";import"./createLucideIcon-3e0SK1Ft.js";import"./chevron-down-mC8WV0Wx.js";import"./AccordionPanel-DDabQDgh.js";import"./useControlled-D1ay0L6N.js";import"./useIsoLayoutEffect-C9Op6ngM.js";import"./useRenderElement-D9GLNK89.js";import"./CompositeList-CzX4kEZg.js";import"./useCompositeListItem-DO1jXbv6.js";import"./useBaseUiId-D16seD9D.js";import"./reason-parts-DmjD0NLx.js";import"./useCollapsiblePanel-CzBw4dGv.js";import"./useTransitionStatus-CsnvVUWz.js";import"./useAnimationFrame-CocdTabW.js";import"./useOnMount-CfbaswBk.js";import"./formatErrorMessage-ChoxhDD1.js";import"./addEventListener-C7Nm7Zds.js";import"./useTimeout-BxdbtGE3.js";import"./useValueAsRef-B-6A0nWU.js";import"./useOpenChangeComplete-BmQXlqEK.js";import"./index-DDD7mMC-.js";import"./index-Cy9N1Age.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useButton-CT0PrBrU.js";import"./useRender-cjxyjSJ3.js";const{expect:m,userEvent:h,within:j}=__STORYBOOK_MODULE_TEST__;function g({chevron:r,...n}){return e.jsxs(p,{...n,children:[e.jsxs(o,{value:"ingredients",children:[e.jsx(a,{chevron:r,children:"Ingredients"}),e.jsx(s,{children:"Oats, water and sea salt"})]}),e.jsxs(o,{value:"process",children:[e.jsx(a,{chevron:r,children:"Process"}),e.jsx(s,{children:"Mix and chill"})]}),e.jsxs(o,{value:"storage",children:[e.jsx(a,{chevron:r,children:"Storage"}),e.jsx(s,{children:"Keep refrigerated"})]})]})}const Z={title:"Design System Package/Accordion",component:p,parameters:{controls:{include:["surface","header","gap","chevron","multiple","disabled"]},docs:{description:{component:"Use contained inside a Card to let the card show through each item. Choose a muted header for a full-width band with a divider. Choose a row header for column alignment. A compact gap separates items by 8px. Each Accordion owns its settings. Choose the disclosure chevron for a right arrow that turns down when the section opens."}}},args:{surface:"canvas",header:"default",gap:"none",chevron:"default",multiple:!1,disabled:!1,defaultValue:["ingredients"]},argTypes:{surface:{control:"inline-radio",options:["canvas","contained"]},header:{control:"inline-radio",options:["default","muted","row"]},gap:{control:"inline-radio",options:["none","compact"]},chevron:{control:"inline-radio",options:["default","disclosure"]},multiple:{control:"boolean"},disabled:{control:"boolean"}},render:r=>e.jsx(g,{...r})},d={},t={args:{surface:"contained",header:"muted",chevron:"disclosure",gap:"compact"},parameters:{controls:{include:["surface","header","chevron","gap"]}},render:r=>e.jsxs(x,{children:[e.jsx(v,{children:e.jsx(A,{render:e.jsx("h2",{}),children:"Recipe details"})}),e.jsx(f,{children:e.jsx(g,{...r})})]}),play:async({canvasElement:r})=>{const n=j(r),c=n.getByRole("button",{name:"Ingredients"}),u=n.getByRole("button",{name:"Process"});await h.click(u),await m(u).toHaveAttribute("aria-expanded","true"),await m(c).toHaveAttribute("aria-expanded","false"),await h.click(c),await m(c).toHaveAttribute("aria-expanded","true"),c.blur()}},l={parameters:{controls:{include:["surface","header","disabled"]}},render:({chevron:r,...n})=>e.jsxs(p,{...n,multiple:!0,defaultValue:["ingredients","process"],children:[e.jsxs(o,{value:"ingredients",children:[e.jsx(a,{chevron:r,children:"Ingredients"}),e.jsx(s,{children:"Oats, water and sea salt"})]}),e.jsxs(o,{value:"process",children:[e.jsx(a,{chevron:r,children:"Process"}),e.jsx(s,{children:"Mix and chill"})]}),e.jsxs(o,{value:"storage",disabled:!0,children:[e.jsx(a,{chevron:r,children:"Storage"}),e.jsx(s,{children:"Keep refrigerated"})]})]})},i={args:{header:"row",chevron:"disclosure",defaultValue:["mix"]},render:({chevron:r,...n})=>e.jsxs(p,{...n,children:[e.jsxs(o,{value:"mix",children:[e.jsxs(a,{className:"pf-story-accordion-columns",chevron:r,children:[e.jsx("span",{children:"Mix"}),e.jsx("span",{children:"10 kg"})]}),e.jsxs(s,{children:[e.jsxs("div",{className:"pf-story-accordion-columns pf-story-accordion-row",children:[e.jsx("span",{"aria-hidden":"true"}),e.jsx("span",{children:"Oats"}),e.jsx("span",{children:"2 kg"})]}),e.jsxs("div",{className:"pf-story-accordion-columns pf-story-accordion-row",children:[e.jsx("span",{"aria-hidden":"true"}),e.jsx("span",{children:"Water"}),e.jsx("span",{children:"8 kg"})]})]})]}),e.jsxs(o,{value:"cool",children:[e.jsxs(a,{className:"pf-story-accordion-columns",chevron:r,children:[e.jsx("span",{children:"Cool"}),e.jsx("span",{children:"10 kg"})]}),e.jsx(s,{children:"Chill the mixture."})]})]})};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:"{}",...d.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    surface: "contained",
    header: "muted",
    chevron: "disclosure",
    gap: "compact"
  },
  parameters: {
    controls: {
      include: ["surface", "header", "chevron", "gap"]
    }
  },
  render: args => <Card>
      <CardHeader>
        <CardTitle render={<h2 />}>Recipe details</CardTitle>
      </CardHeader>
      <CardContent>
        <RecipeSections {...args} />
      </CardContent>
    </Card>,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const ingredients = canvas.getByRole("button", {
      name: "Ingredients"
    });
    const process = canvas.getByRole("button", {
      name: "Process"
    });
    await userEvent.click(process);
    await expect(process).toHaveAttribute("aria-expanded", "true");
    await expect(ingredients).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(ingredients);
    await expect(ingredients).toHaveAttribute("aria-expanded", "true");
    // Leave the specimen at rest after the simulated interaction.
    ingredients.blur();
  }
}`,...t.parameters?.docs?.source},description:{story:"Switch the header between default and muted to compare the two treatments.",...t.parameters?.docs?.description}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      include: ["surface", "header", "disabled"]
    }
  },
  render: ({
    chevron,
    ...args
  }) => <Accordion {...args} multiple defaultValue={["ingredients", "process"]}>
      <AccordionItem value="ingredients">
        <AccordionTrigger chevron={chevron}>Ingredients</AccordionTrigger>
        <AccordionContent>Oats, water and sea salt</AccordionContent>
      </AccordionItem>
      <AccordionItem value="process">
        <AccordionTrigger chevron={chevron}>Process</AccordionTrigger>
        <AccordionContent>Mix and chill</AccordionContent>
      </AccordionItem>
      <AccordionItem value="storage" disabled>
        <AccordionTrigger chevron={chevron}>Storage</AccordionTrigger>
        <AccordionContent>Keep refrigerated</AccordionContent>
      </AccordionItem>
    </Accordion>
}`,...l.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    header: "row",
    chevron: "disclosure",
    defaultValue: ["mix"]
  },
  render: ({
    chevron,
    ...args
  }) => <Accordion {...args}>
      <AccordionItem value="mix">
        <AccordionTrigger className="pf-story-accordion-columns" chevron={chevron}>
          <span>Mix</span>
          <span>10 kg</span>
        </AccordionTrigger>
        <AccordionContent>
          <div className="pf-story-accordion-columns pf-story-accordion-row">
            <span aria-hidden="true" />
            <span>Oats</span>
            <span>2 kg</span>
          </div>
          <div className="pf-story-accordion-columns pf-story-accordion-row">
            <span aria-hidden="true" />
            <span>Water</span>
            <span>8 kg</span>
          </div>
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="cool">
        <AccordionTrigger className="pf-story-accordion-columns" chevron={chevron}>
          <span>Cool</span>
          <span>10 kg</span>
        </AccordionTrigger>
        <AccordionContent>Chill the mixture.</AccordionContent>
      </AccordionItem>
    </Accordion>
}`,...i.parameters?.docs?.source},description:{story:"Share a track definition across each trigger and the plain rows it reveals.",...i.parameters?.docs?.description}}};const $=["Playground","InsideCard","MultipleOpen","AlignedRows"];export{i as AlignedRows,t as InsideCard,l as MultipleOpen,d as Playground,$ as __namedExportsOrder,Z as default};
