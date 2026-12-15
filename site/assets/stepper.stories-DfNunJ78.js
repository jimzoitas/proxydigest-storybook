import{j as a,r as d}from"./iframe-BsAl6Sa_.js";import{S as u}from"./stepper-DVlD4HNb.js";import{I as R}from"./input-DwOQru7j.js";import{B as E}from"./button-Boz-g-t0.js";import"./preload-helper-PPVm8Dsz.js";import"./indicator-cTGK9osh.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./text-JBIr8NdP.js";import"./tooltip-DHaC8Fir.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./TooltipProvider-DRcbEASK.js";import"./ReactStore-DQDyePqS.js";import"./index-CzcO0qz7.js";import"./index-B9TONg8Z.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-DqKsdC5t.js";import"./useIsoLayoutEffect-M-4Wpauv.js";import"./useRenderElement-gHkvd7fG.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-BgeSxt39.js";import"./with-selector-DlUVWgFH.js";import"./FloatingRootStore-CKZRaLpI.js";import"./useOpenChangeComplete-DtN4XdSP.js";import"./useAnimationFrame-gSJXAqu9.js";import"./useOnMount-DYUkjYsl.js";import"./useTimeout-C1qVtmOK.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-gHQJ3Dxh.js";import"./store-SMXkMIgy.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-DSRaxZ7I.js";import"./useBaseUiId-0TWKCUhR.js";import"./safePolygon-Dr-WknvY.js";import"./useFocus-CZJe61-q.js";import"./usePopupHandleStore-BVmake-6.js";import"./FloatingPortalLite-D4-AKKtC.js";import"./usePositioner-C5c3j8Uw.js";import"./DirectionContext-DV8-hmN6.js";import"./useRender-LQO7Jkv8.js";import"./chevron-right-De7rTzsH.js";import"./createLucideIcon-EFLhlGgX.js";import"./icon-BG3IyeT9.js";import"./circle-alert-DZxMWjp2.js";import"./check-04HTCRAw.js";/* empty css                    */import"./Input-CN2GkIu1.js";import"./useSetFieldFocused-Dp_0VIDL.js";import"./useValueChanged-2gSlFyzD.js";import"./Button-BzUGCNZ4.js";import"./useButton-x1zgUIn0.js";import"./loader-circle-0Cnn71lR.js";const{expect:e,fn:A,userEvent:p,within:m}=__STORYBOOK_MODULE_TEST__,l=[{id:"details",title:"Recipe details",subtitle:"Name it and say where it belongs."},{id:"specification",title:"Recipe specs",subtitle:"Optional: copy one or write it here."},{id:"components",title:"Formula & Process",subtitle:"Ingredients, mediums and process steps."}],H=l.map((t,n)=>({...t,completed:n===0,disabled:n===2}));function C(t){const[n,r]=d.useState(t.currentStepId);return a.jsx(u,{...t,currentStepId:n,onStepChange:o=>{r(o),t.onStepChange?.(o)}})}const Pe={title:"Design System Package/Patterns/Stepper",component:u,args:{"aria-label":"Recipe creation steps",completedLabel:"Completed",steps:H,currentStepId:"specification",onStepChange:A()},argTypes:{currentStepId:{control:"inline-radio",options:l.map(t=>t.id)},steps:{control:"object"},completedLabel:{control:"text"},"aria-label":{control:"text"},onStepChange:{control:!1}},parameters:{docs:{description:{component:"Use Stepper when a task has an ordered set of steps. The host supplies translated labels, the current step, completion and navigation. Pass a translated error on a step after validation, then clear it when the user corrects the problem. Use the theme toolbar to compare current, completed, disabled and error states."}}},render:t=>a.jsx(C,{...t},t.currentStepId)},g={},y={render:t=>a.jsxs("figure",{children:[a.jsx(C,{...t},t.currentStepId),a.jsx("figcaption",{children:a.jsxs("ol",{"aria-label":"Stepper anatomy",children:[a.jsxs("li",{children:[a.jsx("strong",{children:"Completed marker."})," A check on a blue circle replaces the step number. Select the completed step to revisit it."]}),a.jsxs("li",{children:[a.jsx("strong",{children:"Current marker and copy."})," An inset border marks the current step. The filled marker shows the open step’s number. Its title names the step and the optional subtitle describes the task."]}),a.jsxs("li",{children:[a.jsx("strong",{children:"Disabled step."})," A dashed marker and muted number, title and subtitle identify a step you cannot visit yet."]})]})})]}),parameters:{controls:{disable:!0}}},w={args:{onStepChange:void 0},render:t=>a.jsx(u,{...t}),play:async({canvasElement:t})=>{const n=m(t);await e(n.getAllByRole("listitem")).toHaveLength(3),await e(n.queryByRole("button")).not.toBeInTheDocument()}};function I(){const t=d.useId(),[n,r]=d.useState("components"),[o,s]=d.useState(""),c=o.trim()?void 0:"Enter a recipe name.";return a.jsxs(a.Fragment,{children:[a.jsx(u,{"aria-label":"Recipe creation steps",completedLabel:"Completed",steps:l.map(i=>({...i,completed:i.id!=="components",error:i.id==="details"?c:void 0})),currentStepId:n,onStepChange:r}),n==="details"&&a.jsxs("label",{htmlFor:t,children:["Recipe name",a.jsx(R,{id:t,value:o,"aria-invalid":!!c,onChange:i=>s(i.target.value)})]})]})}const h={render:()=>a.jsx(I,{}),parameters:{controls:{disable:!0},docs:{description:{story:"Select Recipe details to correct a name flagged during review. A failed step keeps its alert icon and message until the host clears the error."}}},play:async({canvasElement:t})=>{const n=m(t),r=n.getByRole("button",{name:"Recipe details"}),o=n.getByRole("button",{name:"Formula & Process"});await e(r).toHaveAccessibleDescription("Enter a recipe name."),await p.click(r),await e(r).toHaveAttribute("aria-current","step");const s=n.getByRole("textbox",{name:"Recipe name"});await p.type(s,"Oat bar"),await e(r).toHaveAccessibleDescription(l[0].subtitle),await e(n.queryByText("Enter a recipe name.")).not.toBeInTheDocument(),await e(m(r).getByText("1")).toBeVisible(),await p.clear(s),await p.click(o),await e(r).toHaveAccessibleDescription("Enter a recipe name.")}};function T(){const[t,n]=d.useState(1),[r,o]=d.useState(1);function s(){const c=t+1;n(c),o(Math.max(r,c))}return a.jsxs(a.Fragment,{children:[a.jsx(u,{"aria-label":"Recipe creation steps",completedLabel:"Completed",steps:l.map((c,i)=>({...c,completed:i<r,disabled:i>r})),currentStepId:l[t].id,onStepChange:c=>n(l.findIndex(i=>i.id===c))}),a.jsx(E,{type:"button",onClick:s,disabled:t===l.length-1,children:"Continue"})]})}const x={render:()=>a.jsx(T,{}),parameters:{controls:{disable:!0}},play:async({canvasElement:t})=>{const n=m(t),r=n.getByRole("button",{name:"Recipe details"}),o=n.getByRole("button",{name:"Recipe specs"}),s=n.getByRole("button",{name:"Formula & Process"}),c=n.getByRole("button",{name:"Continue"});if(await e(r).toHaveAccessibleDescription(/Completed/),await e(o).toHaveAttribute("aria-current","step"),await e(s).toBeDisabled(),s.getBoundingClientRect().width>0){const i=r.querySelector(".pf-stepper-marker");if(!i)throw new Error("Missing completed step marker.");const S=getComputedStyle(i).getPropertyValue("--group-pattern-creation-page-color-fill-info").trim();await e(S).not.toBe(""),await e(i).toHaveStyle({backgroundColor:S});const B=getComputedStyle(o).getPropertyValue("--group-pattern-creation-page-color-fill-step-current").trim();await e(B).not.toBe(""),await e(o).toHaveStyle({backgroundColor:B}),await e(getComputedStyle(o).boxShadow).not.toBe("none");const v=m(s),f=m(r),b=getComputedStyle(v.getByText("Formula & Process")).color;await e(b).not.toBe(getComputedStyle(f.getByText("Recipe details")).color),await e(b).not.toBe(getComputedStyle(f.getByText(l[0].subtitle)).color),await e(getComputedStyle(v.getByText(l[2].subtitle)).color).toBe(b);const k=v.getByText("3");await e(getComputedStyle(k).color).toBe(b),await e(getComputedStyle(k).borderTopStyle).toBe("dashed")}o.focus(),await p.tab(),await e(c).toHaveFocus(),await p.keyboard("{Enter}"),await e(s).toBeEnabled(),await e(s).toHaveAttribute("aria-current","step"),await p.click(r),await e(r).toHaveAttribute("aria-current","step"),await p.tab(),await e(o).toHaveFocus(),await p.keyboard(" "),await e(o).toHaveAttribute("aria-current","step"),await e(o).toHaveFocus(),await e(s).toBeEnabled()}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:"{}",...g.parameters?.docs?.source}}};y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: args => <figure>
      <ControlledStepper key={args.currentStepId} {...args} />
      <figcaption>
        <ol aria-label="Stepper anatomy">
          <li>
            <strong>Completed marker.</strong> A check on a blue circle replaces
            the step number. Select the completed step to revisit it.
          </li>
          <li>
            <strong>Current marker and copy.</strong> An inset border marks the
            current step. The filled marker shows the open step’s number. Its
            title names the step and the optional subtitle describes the task.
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
}`,...y.parameters?.docs?.source}}};w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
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
}`,...w.parameters?.docs?.source}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: () => <CorrectableErrorExample />,
  parameters: {
    controls: {
      disable: true
    },
    docs: {
      description: {
        story: "Select Recipe details to correct a name flagged during review. A failed step keeps its alert icon and message until the host clears the error."
      }
    }
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const details = canvas.getByRole("button", {
      name: "Recipe details"
    });
    const formula = canvas.getByRole("button", {
      name: "Formula & Process"
    });
    await expect(details).toHaveAccessibleDescription("Enter a recipe name.");
    await userEvent.click(details);
    await expect(details).toHaveAttribute("aria-current", "step");
    const name = canvas.getByRole("textbox", {
      name: "Recipe name"
    });
    await userEvent.type(name, "Oat bar");
    await expect(details).toHaveAccessibleDescription(recipeSteps[0].subtitle);
    await expect(canvas.queryByText("Enter a recipe name.")).not.toBeInTheDocument();
    await expect(within(details).getByText("1")).toBeVisible();
    // Leave the initial review finding visible in Canvas.
    await userEvent.clear(name);
    await userEvent.click(formula);
    await expect(details).toHaveAccessibleDescription("Enter a recipe name.");
  }
}`,...h.parameters?.docs?.source}}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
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
      const completedMarker = details.querySelector<HTMLElement>(".pf-stepper-marker");
      if (!completedMarker) throw new Error("Missing completed step marker.");
      const infoFill = getComputedStyle(completedMarker).getPropertyValue("--group-pattern-creation-page-color-fill-info").trim();
      await expect(infoFill).not.toBe("");
      await expect(completedMarker).toHaveStyle({
        backgroundColor: infoFill
      });
      const currentFill = getComputedStyle(specs).getPropertyValue("--group-pattern-creation-page-color-fill-step-current").trim();
      await expect(currentFill).not.toBe("");
      await expect(specs).toHaveStyle({
        backgroundColor: currentFill
      });
      await expect(getComputedStyle(specs).boxShadow).not.toBe("none");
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
}`,...x.parameters?.docs?.source}}};const Me=["Playground","Anatomy","ReadOnly","ValidationError","NewRecipe"];export{y as Anatomy,x as NewRecipe,g as Playground,w as ReadOnly,h as ValidationError,Me as __namedExportsOrder,Pe as default};
