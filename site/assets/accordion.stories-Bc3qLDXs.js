import{j as e}from"./iframe-DSnPVfSx.js";import{A as c,a as r,b as o,c as s}from"./accordion-BfoEwvhp.js";import{C as x,a as f,b as j,c as A}from"./card-C5XX3dub.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./chevron-right-Rjj_Z1Yu.js";import"./createLucideIcon-K5xw-vBV.js";import"./chevron-down-BAU4qxnS.js";import"./AccordionPanel-KXd3wqNy.js";import"./useControlled-BtSonlQt.js";import"./useIsoLayoutEffect-B1J1KsVg.js";import"./useRenderElement-CfUyKnMf.js";import"./CompositeList-BVYf2leB.js";import"./useCompositeListItem-5p0FazMz.js";import"./useBaseUiId-Cune00ej.js";import"./reason-parts-C6ZAbonZ.js";import"./useCollapsiblePanel-3WIVBxsK.js";import"./useTransitionStatus-B7dI_SmZ.js";import"./useAnimationFrame-B8sCKFDK.js";import"./useOnMount-BD1KVWtN.js";import"./formatErrorMessage-ChoxhDD1.js";import"./addEventListener-C7Nm7Zds.js";import"./useTimeout-jwrGuEg9.js";import"./useValueAsRef-DxTJ0yI-.js";import"./useOpenChangeComplete-CUdeVdYZ.js";import"./index-BnewqLZZ.js";import"./index-C4LTS2Oy.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useButton-4l6fYCz0.js";import"./useRender-C38QX5WF.js";const{expect:h,userEvent:g,within:w}=__STORYBOOK_MODULE_TEST__;function v({chevron:n,...a}){return e.jsxs(c,{...a,children:[e.jsxs(r,{value:"ingredients",children:[e.jsx(o,{chevron:n,children:"Ingredients"}),e.jsx(s,{children:"Oats, water and sea salt"})]}),e.jsxs(r,{value:"process",children:[e.jsx(o,{chevron:n,children:"Process"}),e.jsx(s,{children:"Mix and chill"})]}),e.jsxs(r,{value:"storage",children:[e.jsx(o,{chevron:n,children:"Storage"}),e.jsx(s,{children:"Keep refrigerated"})]})]})}const $={title:"Design System Package/Accordion",component:c,parameters:{controls:{include:["surface","header","rowBand","gap","chevron","multiple","disabled"]},docs:{description:{component:"Use contained inside a Card to let the card show through each item. Choose a muted header for a full-width band with a divider. Choose a row header for column alignment. A compact gap separates items by 8px. Each Accordion owns its settings. Choose the disclosure chevron for a right arrow that turns down when the section opens."}}},args:{surface:"canvas",header:"default",gap:"none",chevron:"default",multiple:!1,disabled:!1,defaultValue:["ingredients"]},argTypes:{surface:{control:"inline-radio",options:["canvas","contained"]},header:{control:"inline-radio",options:["default","muted","row"]},rowBand:{control:"inline-radio",options:[void 0,"recessed"],if:{arg:"header",eq:"row"}},gap:{control:"inline-radio",options:["none","compact"]},chevron:{control:"inline-radio",options:["default","disclosure"]},multiple:{control:"boolean"},disabled:{control:"boolean"}},render:n=>e.jsx(v,{...n})},p={},i={args:{surface:"contained",header:"muted",chevron:"disclosure",gap:"compact"},parameters:{controls:{include:["surface","header","chevron","gap"]}},render:n=>e.jsxs(x,{children:[e.jsx(f,{children:e.jsx(j,{render:e.jsx("h2",{}),children:"Recipe details"})}),e.jsx(A,{children:e.jsx(v,{...n})})]}),play:async({canvasElement:n})=>{const a=w(n),l=a.getByRole("button",{name:"Ingredients"}),m=a.getByRole("button",{name:"Process"});await g.click(m),await h(m).toHaveAttribute("aria-expanded","true"),await h(l).toHaveAttribute("aria-expanded","false"),await g.click(l),await h(l).toHaveAttribute("aria-expanded","true"),l.blur()}},u={parameters:{controls:{include:["surface","header","disabled"]}},render:({chevron:n,...a})=>e.jsxs(c,{...a,multiple:!0,defaultValue:["ingredients","process"],children:[e.jsxs(r,{value:"ingredients",children:[e.jsx(o,{chevron:n,children:"Ingredients"}),e.jsx(s,{children:"Oats, water and sea salt"})]}),e.jsxs(r,{value:"process",children:[e.jsx(o,{chevron:n,children:"Process"}),e.jsx(s,{children:"Mix and chill"})]}),e.jsxs(r,{value:"storage",disabled:!0,children:[e.jsx(o,{chevron:n,children:"Storage"}),e.jsx(s,{children:"Keep refrigerated"})]})]})},t={args:{header:"row",chevron:"disclosure",defaultValue:["mix"]},render:({chevron:n,...a})=>e.jsxs(c,{...a,children:[e.jsxs(r,{value:"mix",children:[e.jsxs(o,{className:"pf-story-accordion-columns",chevron:n,children:[e.jsx("span",{children:"Mix"}),e.jsx("span",{children:"10 kg"})]}),e.jsxs(s,{children:[e.jsxs("div",{className:"pf-story-accordion-columns pf-story-accordion-row",children:[e.jsx("span",{"aria-hidden":"true"}),e.jsx("span",{children:"Oats"}),e.jsx("span",{children:"2 kg"})]}),e.jsxs("div",{className:"pf-story-accordion-columns pf-story-accordion-row",children:[e.jsx("span",{"aria-hidden":"true"}),e.jsx("span",{children:"Water"}),e.jsx("span",{children:"8 kg"})]})]})]}),e.jsxs(r,{value:"cool",children:[e.jsxs(o,{className:"pf-story-accordion-columns",chevron:n,children:[e.jsx("span",{children:"Cool"}),e.jsx("span",{children:"10 kg"})]}),e.jsx(s,{children:"Chill the mixture."})]})]})},d={args:{header:"row",rowBand:"recessed",surface:"contained",chevron:"disclosure",defaultValue:["blend"]},parameters:{controls:{include:["rowBand","surface","chevron","disabled"]}},render:({chevron:n,...a})=>e.jsx(x,{children:e.jsxs(c,{...a,children:[e.jsxs(r,{value:"blend",children:[e.jsxs(o,{className:"pf-story-accordion-columns",chevron:n,children:[e.jsx("span",{children:"Blend"}),e.jsx("span",{children:"10 kg"})]}),e.jsx(s,{children:e.jsx(c,{header:"row",rowBand:"recessed",defaultValue:["inputs"],children:e.jsxs(r,{value:"inputs",children:[e.jsxs(o,{className:"pf-story-accordion-columns",chevron:n,children:[e.jsx("span",{children:"Inputs"}),e.jsx("span",{children:"Amount"})]}),e.jsxs(s,{children:[e.jsxs("div",{className:"pf-story-accordion-columns pf-story-accordion-row",children:[e.jsx("span",{"aria-hidden":"true"}),e.jsx("span",{children:"Oats"}),e.jsx("span",{children:"2 kg"})]}),e.jsxs("div",{className:"pf-story-accordion-columns pf-story-accordion-row",children:[e.jsx("span",{"aria-hidden":"true"}),e.jsx("span",{children:"Water"}),e.jsx("span",{children:"8 kg"})]})]})]})})})]}),e.jsxs(r,{value:"chill",children:[e.jsxs(o,{className:"pf-story-accordion-columns",chevron:n,children:[e.jsx("span",{children:"Chill"}),e.jsx("span",{children:"10 kg"})]}),e.jsx(s,{children:"Cool before storage."})]})]})})};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:"{}",...p.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
}`,...i.parameters?.docs?.source},description:{story:"Switch the header between default and muted to compare the two treatments.",...i.parameters?.docs?.description}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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
}`,...u.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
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
}`,...t.parameters?.docs?.source},description:{story:"Share a track definition across each trigger and the plain rows it reveals.",...t.parameters?.docs?.description}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    header: "row",
    rowBand: "recessed",
    surface: "contained",
    chevron: "disclosure",
    defaultValue: ["blend"]
  },
  parameters: {
    controls: {
      include: ["rowBand", "surface", "chevron", "disabled"]
    }
  },
  render: ({
    chevron,
    ...args
  }) => <Card>
      <Accordion {...args}>
        <AccordionItem value="blend">
          <AccordionTrigger className="pf-story-accordion-columns" chevron={chevron}>
            <span>Blend</span>
            <span>10 kg</span>
          </AccordionTrigger>
          <AccordionContent>
            <Accordion header="row" rowBand="recessed" defaultValue={["inputs"]}>
              <AccordionItem value="inputs">
                <AccordionTrigger className="pf-story-accordion-columns" chevron={chevron}>
                  <span>Inputs</span>
                  <span>Amount</span>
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
            </Accordion>
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="chill">
          <AccordionTrigger className="pf-story-accordion-columns" chevron={chevron}>
            <span>Chill</span>
            <span>10 kg</span>
          </AccordionTrigger>
          <AccordionContent>Cool before storage.</AccordionContent>
        </AccordionItem>
      </Accordion>
    </Card>
}`,...d.parameters?.docs?.source},description:{story:"Recessed bands keep the row grid. Each nested root opts in independently.",...d.parameters?.docs?.description}}};const ee=["Playground","InsideCard","MultipleOpen","AlignedRows","RecessedRows"];export{t as AlignedRows,i as InsideCard,u as MultipleOpen,p as Playground,d as RecessedRows,ee as __namedExportsOrder,$ as default};
