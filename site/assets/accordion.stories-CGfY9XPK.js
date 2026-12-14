import{r as u,j as e}from"./iframe-DqysyKgU.js";import{c as g}from"./cn-M6QGW1UD.js";import{C as A}from"./chevron-down-D7qYNtR9.js";import{d as v,A as j,a as C,b,c as w}from"./AccordionPanel-fLouA_0O.js";import{C as y,a as T,b as I,d as _}from"./card-BvS5Hrsl.js";import"./preload-helper-PPVm8Dsz.js";import"./clsx-B-dksMZM.js";import"./createLucideIcon-BmqEkrRq.js";import"./useControlled-CA6x0lJF.js";import"./useIsoLayoutEffect-Ctem3BXr.js";import"./useRenderElement-BwAc4f20.js";import"./CompositeList-DUmspVn0.js";import"./useCompositeListItem-dDACiVra.js";import"./useBaseUiId-B-N8Ci_0.js";import"./reason-parts-CL3gZYqn.js";import"./useCollapsiblePanel-CWzhUejd.js";import"./useTransitionStatus-B-y59qjF.js";import"./useAnimationFrame-Cm-t9yFf.js";import"./useOnMount-DwVLf5U5.js";import"./formatErrorMessage-ChoxhDD1.js";import"./addEventListener-C7Nm7Zds.js";import"./useTimeout-BCua0deO.js";import"./useValueAsRef-_OXW-Tp4.js";import"./useOpenChangeComplete-CLngVyGY.js";import"./index-B_5hGyID.js";import"./index-2LTfK-9M.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useButton-CVLyGkpJ.js";import"./useRender-CVeT4MAM.js";const x=u.createContext({});function p({surface:r,header:t,...n}){const a=u.useMemo(()=>({surface:r,header:t}),[r,t]);return e.jsx(x.Provider,{value:a,children:e.jsx(v,{...n})})}function o({className:r,...t}){const{surface:n,header:a}=u.useContext(x);return e.jsx(j,{className:g("pf-accordion-item",r),"data-surface":n==="contained"?n:void 0,"data-header":a==="muted"?a:void 0,...t})}function s({className:r,children:t,...n}){return e.jsx(C,{className:"pf-accordion-header",children:e.jsxs(b,{className:g("pf-accordion-trigger",r),...n,children:[e.jsx(A,{className:"pf-accordion-chevron","aria-hidden":"true"}),t]})})}function i({className:r,children:t,...n}){return e.jsx(w,{className:"pf-accordion-content",...n,children:e.jsx("div",{className:r,children:t})})}p.__docgenInfo={description:"Expandable sections. Set `multiple` to let several stay open together.",methods:[],displayName:"Accordion",props:{surface:{required:!1,tsType:{name:"union",raw:'"canvas" | "contained"',elements:[{name:"literal",value:'"canvas"'},{name:"literal",value:'"contained"'}]},description:"Use contained inside a Card to let its surface show through the items."},header:{required:!1,tsType:{name:"union",raw:'"default" | "muted"',elements:[{name:"literal",value:'"default"'},{name:"literal",value:'"muted"'}]},description:"A muted header spans the item and separates the heading from the panel."}}};o.__docgenInfo={description:"",methods:[],displayName:"AccordionItem",props:{className:{required:!1,tsType:{name:"string"},description:""}}};s.__docgenInfo={description:"The section's heading button, with a chevron that turns when the section opens.",methods:[],displayName:"AccordionTrigger",props:{className:{required:!1,tsType:{name:"string"},description:""}}};i.__docgenInfo={description:"",methods:[],displayName:"AccordionContent",props:{className:{required:!1,tsType:{name:"string"},description:""}}};const{expect:m,userEvent:h,within:S}=__STORYBOOK_MODULE_TEST__;function f(r){return e.jsxs(p,{...r,children:[e.jsxs(o,{value:"ingredients",children:[e.jsx(s,{children:"Ingredients"}),e.jsx(i,{children:"Oats, water and sea salt"})]}),e.jsxs(o,{value:"process",children:[e.jsx(s,{children:"Process"}),e.jsx(i,{children:"Mix and chill"})]}),e.jsxs(o,{value:"storage",children:[e.jsx(s,{children:"Storage"}),e.jsx(i,{children:"Keep refrigerated"})]})]})}const ae={title:"Design System Package/Accordion",component:p,parameters:{controls:{include:["surface","header","multiple","disabled"]},docs:{description:{component:"Use contained inside a Card to let the card show through each item. Choose a muted header for a full-width band with a divider. Both settings apply to the nearest Accordion."}}},args:{surface:"canvas",header:"default",multiple:!1,disabled:!1,defaultValue:["ingredients"]},argTypes:{surface:{control:"inline-radio",options:["canvas","contained"]},header:{control:"inline-radio",options:["default","muted"]},multiple:{control:"boolean"},disabled:{control:"boolean"}},render:r=>e.jsx(f,{...r})},d={},c={args:{surface:"contained",header:"muted"},parameters:{controls:{include:["surface","header"]}},render:r=>e.jsxs(y,{children:[e.jsx(T,{children:e.jsx(I,{render:e.jsx("h2",{}),children:"Recipe details"})}),e.jsx(_,{children:e.jsx(f,{...r})})]}),play:async({canvasElement:r})=>{const t=S(r),n=t.getByRole("button",{name:"Ingredients"}),a=t.getByRole("button",{name:"Process"});await h.click(a),await m(a).toHaveAttribute("aria-expanded","true"),await m(n).toHaveAttribute("aria-expanded","false"),await h.click(n),await m(n).toHaveAttribute("aria-expanded","true"),n.blur()}},l={parameters:{controls:{include:["surface","header","disabled"]}},render:r=>e.jsxs(p,{...r,multiple:!0,defaultValue:["ingredients","process"],children:[e.jsxs(o,{value:"ingredients",children:[e.jsx(s,{children:"Ingredients"}),e.jsx(i,{children:"Oats, water and sea salt"})]}),e.jsxs(o,{value:"process",children:[e.jsx(s,{children:"Process"}),e.jsx(i,{children:"Mix and chill"})]}),e.jsxs(o,{value:"storage",disabled:!0,children:[e.jsx(s,{children:"Storage"}),e.jsx(i,{children:"Keep refrigerated"})]})]})};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:"{}",...d.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    surface: "contained",
    header: "muted"
  },
  parameters: {
    controls: {
      include: ["surface", "header"]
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
}`,...c.parameters?.docs?.source},description:{story:"Switch the header between default and muted to compare the two treatments.",...c.parameters?.docs?.description}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      include: ["surface", "header", "disabled"]
    }
  },
  render: args => <Accordion {...args} multiple defaultValue={["ingredients", "process"]}>
      <AccordionItem value="ingredients">
        <AccordionTrigger>Ingredients</AccordionTrigger>
        <AccordionContent>Oats, water and sea salt</AccordionContent>
      </AccordionItem>
      <AccordionItem value="process">
        <AccordionTrigger>Process</AccordionTrigger>
        <AccordionContent>Mix and chill</AccordionContent>
      </AccordionItem>
      <AccordionItem value="storage" disabled>
        <AccordionTrigger>Storage</AccordionTrigger>
        <AccordionContent>Keep refrigerated</AccordionContent>
      </AccordionItem>
    </Accordion>
}`,...l.parameters?.docs?.source}}};const oe=["Playground","InsideCard","MultipleOpen"];export{c as InsideCard,l as MultipleOpen,d as Playground,oe as __namedExportsOrder,ae as default};
