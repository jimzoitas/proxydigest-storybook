import{j as a,r as w}from"./iframe-B7ew1KqZ.js";import{S as h}from"./stepper-B-5ptmv-.js";import{B}from"./button-CU1dxtCe.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./check-aJuQxJlx.js";import"./createLucideIcon-Ba4d2DuS.js";import"./chevron-right-CI6zMaRW.js";import"./indicator-D6GeKB19.js";import"./Button-D7DQeYuA.js";import"./useButton-pCuP0jwg.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-DJwqI4J5.js";import"./useRenderElement-D2uyA3TO.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-BWG3lhAo.js";const{expect:t,fn:k,userEvent:p,within:y}=__STORYBOOK_MODULE_TEST__,l=[{id:"details",title:"Recipe details",subtitle:"Name it and say where it belongs."},{id:"specification",title:"Recipe specs",subtitle:"Optional: copy one or write it here."},{id:"components",title:"Formula & Process",subtitle:"Ingredients, mediums and process steps."}],f=l.map((e,n)=>({...e,completed:n===0,disabled:n===2}));function v(e){const[n,o]=w.useState(e.currentStepId);return a.jsx(h,{...e,currentStepId:n,onStepChange:s=>{o(s),e.onStepChange?.(s)}})}const K={title:"Design System Package/Patterns/Stepper",component:h,args:{"aria-label":"Recipe creation steps",completedLabel:"Completed",steps:f,currentStepId:"specification",onStepChange:k()},argTypes:{currentStepId:{control:"inline-radio",options:l.map(e=>e.id)},steps:{control:"object"},completedLabel:{control:"text"},"aria-label":{control:"text"},onStepChange:{control:!1}},parameters:{docs:{description:{component:"Use Stepper when a task has an ordered set of steps. The host supplies translated labels, the current step, completion, and which steps a user may visit. Use the theme toolbar to compare the disabled marker, title and subtitle in light and dark."}}},render:e=>a.jsx(v,{...e},e.currentStepId)},u={},m={render:e=>a.jsxs("figure",{children:[a.jsx(v,{...e},e.currentStepId),a.jsx("figcaption",{children:a.jsxs("ol",{"aria-label":"Stepper anatomy",children:[a.jsxs("li",{children:[a.jsx("strong",{children:"Completed marker."})," A check replaces the step number. Select the completed step to revisit it."]}),a.jsxs("li",{children:[a.jsx("strong",{children:"Current marker and copy."})," The filled marker shows the open step’s number. Its title names the step and the optional subtitle describes the task."]}),a.jsxs("li",{children:[a.jsx("strong",{children:"Disabled step."})," A dashed marker and muted number, title and subtitle identify a step you cannot visit yet."]})]})})]}),parameters:{controls:{disable:!0}}},b={args:{onStepChange:void 0},render:e=>a.jsx(h,{...e}),play:async({canvasElement:e})=>{const n=y(e);await t(n.getAllByRole("listitem")).toHaveLength(3),await t(n.queryByRole("button")).not.toBeInTheDocument()}};function C(){const[e,n]=w.useState(1),[o,s]=w.useState(1);function r(){const i=e+1;n(i),s(Math.max(o,i))}return a.jsxs(a.Fragment,{children:[a.jsx(h,{"aria-label":"Recipe creation steps",completedLabel:"Completed",steps:l.map((i,c)=>({...i,completed:c<o,disabled:c>o})),currentStepId:l[e].id,onStepChange:i=>n(l.findIndex(c=>c.id===i))}),a.jsx(B,{type:"button",onClick:r,disabled:e===l.length-1,children:"Continue"})]})}const g={render:()=>a.jsx(C,{}),parameters:{controls:{disable:!0}},play:async({canvasElement:e})=>{const n=y(e),o=n.getByRole("button",{name:"Recipe details"}),s=n.getByRole("button",{name:"Recipe specs"}),r=n.getByRole("button",{name:"Formula & Process"}),i=n.getByRole("button",{name:"Continue"});if(await t(o).toHaveAccessibleDescription(/Completed/),await t(s).toHaveAttribute("aria-current","step"),await t(r).toBeDisabled(),r.getBoundingClientRect().width>0){const c=y(r),x=y(o),d=getComputedStyle(c.getByText("Formula & Process")).color;await t(d).not.toBe(getComputedStyle(x.getByText("Recipe details")).color),await t(d).not.toBe(getComputedStyle(x.getByText(l[0].subtitle)).color),await t(getComputedStyle(c.getByText(l[2].subtitle)).color).toBe(d);const S=c.getByText("3");await t(getComputedStyle(S).color).toBe(d),await t(getComputedStyle(S).borderTopStyle).toBe("dashed")}s.focus(),await p.tab(),await t(i).toHaveFocus(),await p.keyboard("{Enter}"),await t(r).toBeEnabled(),await t(r).toHaveAttribute("aria-current","step"),await p.click(o),await t(o).toHaveAttribute("aria-current","step"),await p.tab(),await t(s).toHaveFocus(),await p.keyboard(" "),await t(s).toHaveAttribute("aria-current","step"),await t(s).toHaveFocus(),await t(r).toBeEnabled()}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:"{}",...u.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: args => <figure>
      <ControlledStepper key={args.currentStepId} {...args} />
      <figcaption>
        <ol aria-label="Stepper anatomy">
          <li>
            <strong>Completed marker.</strong> A check replaces the step number.
            Select the completed step to revisit it.
          </li>
          <li>
            <strong>Current marker and copy.</strong> The filled marker shows
            the open step’s number. Its title names the step and the optional
            subtitle describes the task.
          </li>
          <li>
            <strong>Disabled step.</strong> A dashed marker and muted number,
            title and subtitle identify a step you cannot visit yet.
          </li>
        </ol>
      </figcaption>
    </figure>,
  parameters: {
    controls: {
      disable: true
    }
  }
}`,...m.parameters?.docs?.source}}};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    onStepChange: undefined
  },
  render: args => <Stepper {...args} />,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getAllByRole("listitem")).toHaveLength(3);
    await expect(canvas.queryByRole("button")).not.toBeInTheDocument();
  }
}`,...b.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: () => <NewRecipeExample />,
  parameters: {
    controls: {
      disable: true
    }
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const details = canvas.getByRole("button", {
      name: "Recipe details"
    });
    const specs = canvas.getByRole("button", {
      name: "Recipe specs"
    });
    const formula = canvas.getByRole("button", {
      name: "Formula & Process"
    });
    const next = canvas.getByRole("button", {
      name: "Continue"
    });
    await expect(details).toHaveAccessibleDescription(/Completed/);
    await expect(specs).toHaveAttribute("aria-current", "step");
    await expect(formula).toBeDisabled();
    // Portable stories have no layout or styles. A rendered story also checks
    // the original regression, where child labels and badges kept enabled ink.
    if (formula.getBoundingClientRect().width > 0) {
      const locked = within(formula);
      const available = within(details);
      const disabledInk = getComputedStyle(locked.getByText("Formula & Process")).color;
      await expect(disabledInk).not.toBe(getComputedStyle(available.getByText("Recipe details")).color);
      await expect(disabledInk).not.toBe(getComputedStyle(available.getByText(recipeSteps[0].subtitle)).color);
      await expect(getComputedStyle(locked.getByText(recipeSteps[2].subtitle)).color).toBe(disabledInk);
      const number = locked.getByText("3");
      await expect(getComputedStyle(number).color).toBe(disabledInk);
      await expect(getComputedStyle(number).borderTopStyle).toBe("dashed");
    }
    specs.focus();
    await userEvent.tab();
    await expect(next).toHaveFocus();
    await userEvent.keyboard("{Enter}");
    await expect(formula).toBeEnabled();
    await expect(formula).toHaveAttribute("aria-current", "step");
    await userEvent.click(details);
    await expect(details).toHaveAttribute("aria-current", "step");
    await userEvent.tab();
    await expect(specs).toHaveFocus();
    await userEvent.keyboard(" ");
    await expect(specs).toHaveAttribute("aria-current", "step");
    await expect(specs).toHaveFocus();
    await expect(formula).toBeEnabled();
  }
}`,...g.parameters?.docs?.source}}};const Y=["Playground","Anatomy","ReadOnly","NewRecipe"];export{m as Anatomy,g as NewRecipe,u as Playground,b as ReadOnly,Y as __namedExportsOrder,K as default};
