import{j as e}from"./iframe-DPQBYHbS.js";import{A as p,a as t,b as a,c as o}from"./accordion-Sa-Ks9MV.js";import{C as g,a as x,b as v,c as f}from"./card-DTrfFil8.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./chevron-right-FZJDr-Ea.js";import"./createLucideIcon-C57e4lWF.js";import"./chevron-down-B0CjPuFG.js";import"./AccordionPanel-C4KZUzwU.js";import"./useControlled-DzqfvdpJ.js";import"./useIsoLayoutEffect-D322mWzZ.js";import"./useRenderElement-qZWeweWk.js";import"./CompositeList-CUTHO7hQ.js";import"./useCompositeListItem-DwzHmvh-.js";import"./useBaseUiId-rGMvcBCx.js";import"./reason-parts-DDHw2apc.js";import"./useCollapsiblePanel-CrlenT6r.js";import"./useTransitionStatus-CRt7gWQj.js";import"./useAnimationFrame-wjsbGGwh.js";import"./useOnMount-BEW4WygX.js";import"./formatErrorMessage-ChoxhDD1.js";import"./addEventListener-C7Nm7Zds.js";import"./useTimeout-CCs1BOoq.js";import"./useValueAsRef-DyCRRm18.js";import"./useOpenChangeComplete-CmvsLXTW.js";import"./index-DqjgsOZ5.js";import"./index-BXwVUhMj.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useButton-MxsuoZcf.js";import"./useRender-D3cwkaeR.js";const{expect:l,userEvent:m,within:A}=__STORYBOOK_MODULE_TEST__;function h({chevron:r,...n}){return e.jsxs(p,{...n,children:[e.jsxs(t,{value:"ingredients",children:[e.jsx(a,{chevron:r,children:"Ingredients"}),e.jsx(o,{children:"Oats, water and sea salt"})]}),e.jsxs(t,{value:"process",children:[e.jsx(a,{chevron:r,children:"Process"}),e.jsx(o,{children:"Mix and chill"})]}),e.jsxs(t,{value:"storage",children:[e.jsx(a,{chevron:r,children:"Storage"}),e.jsx(o,{children:"Keep refrigerated"})]})]})}const X={title:"Design System Package/Accordion",component:p,parameters:{controls:{include:["surface","header","chevron","multiple","disabled"]},docs:{description:{component:"Use contained inside a Card to let the card show through each item. Choose a muted header for a full-width band with a divider. Both settings apply to the nearest Accordion. Choose the disclosure chevron for a right arrow that turns down when the section opens."}}},args:{surface:"canvas",header:"default",chevron:"default",multiple:!1,disabled:!1,defaultValue:["ingredients"]},argTypes:{surface:{control:"inline-radio",options:["canvas","contained"]},header:{control:"inline-radio",options:["default","muted"]},chevron:{control:"inline-radio",options:["default","disclosure"]},multiple:{control:"boolean"},disabled:{control:"boolean"}},render:r=>e.jsx(h,{...r})},c={},i={args:{surface:"contained",header:"muted",chevron:"disclosure"},parameters:{controls:{include:["surface","header","chevron"]}},render:r=>e.jsxs(g,{children:[e.jsx(x,{children:e.jsx(v,{render:e.jsx("h2",{}),children:"Recipe details"})}),e.jsx(f,{children:e.jsx(h,{...r})})]}),play:async({canvasElement:r})=>{const n=A(r),s=n.getByRole("button",{name:"Ingredients"}),u=n.getByRole("button",{name:"Process"});await m.click(u),await l(u).toHaveAttribute("aria-expanded","true"),await l(s).toHaveAttribute("aria-expanded","false"),await m.click(s),await l(s).toHaveAttribute("aria-expanded","true"),s.blur()}},d={parameters:{controls:{include:["surface","header","disabled"]}},render:({chevron:r,...n})=>e.jsxs(p,{...n,multiple:!0,defaultValue:["ingredients","process"],children:[e.jsxs(t,{value:"ingredients",children:[e.jsx(a,{chevron:r,children:"Ingredients"}),e.jsx(o,{children:"Oats, water and sea salt"})]}),e.jsxs(t,{value:"process",children:[e.jsx(a,{chevron:r,children:"Process"}),e.jsx(o,{children:"Mix and chill"})]}),e.jsxs(t,{value:"storage",disabled:!0,children:[e.jsx(a,{chevron:r,children:"Storage"}),e.jsx(o,{children:"Keep refrigerated"})]})]})};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:"{}",...c.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    surface: "contained",
    header: "muted",
    chevron: "disclosure"
  },
  parameters: {
    controls: {
      include: ["surface", "header", "chevron"]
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
}`,...i.parameters?.docs?.source},description:{story:"Switch the header between default and muted to compare the two treatments.",...i.parameters?.docs?.description}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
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
}`,...d.parameters?.docs?.source}}};const Z=["Playground","InsideCard","MultipleOpen"];export{i as InsideCard,d as MultipleOpen,c as Playground,Z as __namedExportsOrder,X as default};
