import{j as a,r as m}from"./iframe-K1R4CZVx.js";import{S as u}from"./stepper-CIILMM9H.js";import{L as E}from"./lightbulb-DvA0H1TF.js";import{S as I}from"./sparkle-CfTX2R0T.js";import{T as A}from"./target-D5DP2Ioe.js";import{F as H}from"./flask-conical-DIR2XGCG.js";import{I as T}from"./input-B_spoXbP.js";import{B as j}from"./button-Ch3YhtWe.js";import"./preload-helper-PPVm8Dsz.js";import"./indicator-C0zDjy0c.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./text-CxvYGJwF.js";import"./tooltip-Bp09pMrS.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./TooltipProvider-BkWTmBDB.js";import"./ReactStore-s7IYDL4T.js";import"./index-CT-DsFpN.js";import"./index-BoTPHO1j.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-D8LWbB_E.js";import"./useIsoLayoutEffect-Ui0tavza.js";import"./useRenderElement-BopUc8DD.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-B1o38HnF.js";import"./with-selector-DoKHu1VW.js";import"./FloatingRootStore-BO5FXFvi.js";import"./useOpenChangeComplete-C4KXyQrK.js";import"./useAnimationFrame-D2IQmd1c.js";import"./useOnMount-BUqiGc4H.js";import"./useTimeout-BP4C7i29.js";import"./useTransitionStatus-DRYyZ2Ur.js";import"./store-DmcBanQr.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-Dxr83XH1.js";import"./useBaseUiId-D75qQ82V.js";import"./safePolygon-BskZebMG.js";import"./useFocus-kfjoOp4B.js";import"./usePopupHandleStore-BwcIJwNQ.js";import"./FloatingPortalLite-CnjvBG62.js";import"./usePositioner-CzVWhKvX.js";import"./DirectionContext-DqzhWl7E.js";import"./useRender-D6xiNMxE.js";import"./chevron-right-hrGR5hwk.js";import"./createLucideIcon-DRdgpoQP.js";import"./icon-BDyhv6I4.js";import"./circle-alert-Dy4L_qKQ.js";import"./spinner-markup-CDexeQyH.js";import"./check-DI-BZSO8.js";/* empty css                    */import"./Input-DDPGtl8Y.js";import"./useSetFieldFocused-CjlYDFNE.js";import"./useValueChanged-BcrdzY64.js";import"./loader-circle-S_WldxT7.js";import"./plus-B_eMTu8w.js";import"./sparkles-BCRP0k4V.js";import"./Button-C7d2TF4Z.js";import"./useButton-BPGCWeRx.js";const{expect:t,fn:F,userEvent:l,within:d}=__STORYBOOK_MODULE_TEST__,p=[{id:"details",title:"Recipe details",subtitle:"Name it and say where it belongs."},{id:"specification",title:"Recipe specs",subtitle:"Optional: copy one or write it here."},{id:"components",title:"Formula & Process",subtitle:"Ingredients, mediums and process steps."}],P=p.map((e,n)=>({...e,completed:n===0,disabled:n===2}));function k(e){const[n,r]=m.useState(e.currentStepId);return a.jsx(u,{...e,currentStepId:n,onStepChange:o=>{r(o),e.onStepChange?.(o)}})}const ze={title:"Design System Package/Patterns/Stepper",component:u,args:{"aria-label":"Recipe creation steps",completedLabel:"Completed",steps:P,currentStepId:"specification",onStepChange:F()},argTypes:{currentStepId:{control:"inline-radio",options:p.map(e=>e.id)},steps:{control:"object"},density:{control:"inline-radio",options:["default","compact"]},completedLabel:{control:"text"},"aria-label":{control:"text"},onStepChange:{control:!1}},parameters:{docs:{description:{component:"Use Stepper when a task has an ordered set of steps. The host supplies translated labels, the current step, completion and navigation. Pass a translated error on a step after validation, then clear it when the user corrects the problem. Use the theme toolbar to compare current, completed, disabled and error states."}}},render:e=>a.jsx(k,{...e},e.currentStepId)},g={},y={args:{density:"compact",layout:"scroll",currentStepId:"concept"},render:e=>a.jsx(k,{...e,steps:[{id:"input",title:"Input",icon:a.jsx(E,{}),completed:!0},{id:"concept",title:"Concept",icon:a.jsx(I,{}),busyLabel:"Checking feasibility"},{id:"targets",title:"Recipe targets",icon:a.jsx(A,{}),disabled:!0},{id:"recipe",title:"Recipe",icon:a.jsx(H,{}),disabled:!0}]}),parameters:{controls:{disable:!0},docs:{description:{story:"Compact steps keep subtitles available to screen readers. A busy step shows a small Spinner in its marker, even when another step is selected. Clear busyLabel when work stops to restore the icon, number or completion check."}}},play:async({canvasElement:e})=>{const n=d(e);await l.click(n.getByRole("button",{name:"Input"})),await t(n.getByRole("button",{name:"Input"})).toHaveAttribute("aria-current","step"),await t(n.getByRole("status",{name:"Checking feasibility"})).toBeVisible()}},w={render:e=>a.jsxs("figure",{children:[a.jsx(k,{...e},e.currentStepId),a.jsx("figcaption",{children:a.jsxs("ol",{"aria-label":"Stepper anatomy",children:[a.jsxs("li",{children:[a.jsx("strong",{children:"Completed marker."})," A check on a blue circle replaces the step number. Select the completed step to revisit it."]}),a.jsxs("li",{children:[a.jsx("strong",{children:"Current marker and copy."})," An inset border marks the current step. The filled marker shows the open step’s number. Its title names the step and the optional subtitle describes the task."]}),a.jsxs("li",{children:[a.jsx("strong",{children:"Disabled step."})," A dashed marker and muted number, title and subtitle identify a step you cannot visit yet."]})]})})]}),parameters:{controls:{disable:!0}}},h={args:{onStepChange:void 0},render:e=>a.jsx(u,{...e}),play:async({canvasElement:e})=>{const n=d(e);await t(n.getAllByRole("listitem")).toHaveLength(3),await t(n.queryByRole("button")).not.toBeInTheDocument()}};function D(){const e=m.useId(),[n,r]=m.useState("components"),[o,i]=m.useState(""),c=o.trim()?void 0:"Enter a recipe name.";return a.jsxs(a.Fragment,{children:[a.jsx(u,{"aria-label":"Recipe creation steps",completedLabel:"Completed",steps:p.map(s=>({...s,completed:s.id!=="components",error:s.id==="details"?c:void 0})),currentStepId:n,onStepChange:r}),n==="details"&&a.jsxs("label",{htmlFor:e,children:["Recipe name",a.jsx(T,{id:e,value:o,"aria-invalid":!!c,onChange:s=>i(s.target.value)})]})]})}const v={render:()=>a.jsx(D,{}),parameters:{controls:{disable:!0},docs:{description:{story:"Select Recipe details to correct a name flagged during review. A failed step keeps its alert icon and message until the host clears the error."}}},play:async({canvasElement:e})=>{const n=d(e),r=n.getByRole("button",{name:"Recipe details"}),o=n.getByRole("button",{name:"Formula & Process"});await t(r).toHaveAccessibleDescription("Enter a recipe name."),await l.click(r),await t(r).toHaveAttribute("aria-current","step");const i=n.getByRole("textbox",{name:"Recipe name"});await l.type(i,"Oat bar"),await t(r).toHaveAccessibleDescription(p[0].subtitle),await t(n.queryByText("Enter a recipe name.")).not.toBeInTheDocument(),await t(d(r).getByText("1")).toBeVisible(),await l.clear(i),await l.click(o),await t(r).toHaveAccessibleDescription("Enter a recipe name.")}};function L(){const[e,n]=m.useState(1),[r,o]=m.useState(1);function i(){const c=e+1;n(c),o(Math.max(r,c))}return a.jsxs(a.Fragment,{children:[a.jsx(u,{"aria-label":"Recipe creation steps",completedLabel:"Completed",steps:p.map((c,s)=>({...c,completed:s<r,disabled:s>r})),currentStepId:p[e].id,onStepChange:c=>n(p.findIndex(s=>s.id===c))}),a.jsx(j,{type:"button",onClick:i,disabled:e===p.length-1,children:"Continue"})]})}const x={render:()=>a.jsx(L,{}),parameters:{controls:{disable:!0}},play:async({canvasElement:e})=>{const n=d(e),r=n.getByRole("button",{name:"Recipe details"}),o=n.getByRole("button",{name:"Recipe specs"}),i=n.getByRole("button",{name:"Formula & Process"}),c=n.getByRole("button",{name:"Continue"});if(await t(r).toHaveAccessibleDescription(/Completed/),await t(o).toHaveAttribute("aria-current","step"),await t(i).toBeDisabled(),i.getBoundingClientRect().width>0){const s=r.querySelector(".pf-stepper-marker");if(!s)throw new Error("Missing completed step marker.");const B=getComputedStyle(s).getPropertyValue("--group-pattern-creation-page-color-fill-info").trim();await t(B).not.toBe(""),await t(s).toHaveStyle({backgroundColor:B});const f=getComputedStyle(o).getPropertyValue("--group-pattern-creation-page-color-fill-step-current").trim();await t(f).not.toBe(""),await t(o).toHaveStyle({backgroundColor:f}),await t(getComputedStyle(o).boxShadow).not.toBe("none");const S=d(i),C=d(r),b=getComputedStyle(S.getByText("Formula & Process")).color;await t(b).not.toBe(getComputedStyle(C.getByText("Recipe details")).color),await t(b).not.toBe(getComputedStyle(C.getByText(p[0].subtitle)).color),await t(getComputedStyle(S.getByText(p[2].subtitle)).color).toBe(b);const R=S.getByText("3");await t(getComputedStyle(R).color).toBe(b),await t(getComputedStyle(R).borderTopStyle).toBe("dashed")}o.focus(),await l.tab(),await t(c).toHaveFocus(),await l.keyboard("{Enter}"),await t(i).toBeEnabled(),await t(i).toHaveAttribute("aria-current","step"),await l.click(r),await t(r).toHaveAttribute("aria-current","step"),await l.tab(),await t(o).toHaveFocus(),await l.keyboard(" "),await t(o).toHaveAttribute("aria-current","step"),await t(o).toHaveFocus(),await t(i).toBeEnabled()}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:"{}",...g.parameters?.docs?.source}}};y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    density: "compact",
    layout: "scroll",
    currentStepId: "concept"
  },
  render: args => <ControlledStepper {...args} steps={[{
    id: "input",
    title: "Input",
    icon: <Lightbulb />,
    completed: true
  }, {
    id: "concept",
    title: "Concept",
    icon: <Sparkle />,
    busyLabel: "Checking feasibility"
  }, {
    id: "targets",
    title: "Recipe targets",
    icon: <Target />,
    disabled: true
  }, {
    id: "recipe",
    title: "Recipe",
    icon: <FlaskConical />,
    disabled: true
  }]} />,
  parameters: {
    controls: {
      disable: true
    },
    docs: {
      description: {
        story: "Compact steps keep subtitles available to screen readers. A busy step shows a small Spinner in its marker, even when another step is selected. Clear busyLabel when work stops to restore the icon, number or completion check."
      }
    }
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("button", {
      name: "Input"
    }));
    await expect(canvas.getByRole("button", {
      name: "Input"
    })).toHaveAttribute("aria-current", "step");
    await expect(canvas.getByRole("status", {
      name: "Checking feasibility"
    })).toBeVisible();
  }
}`,...y.parameters?.docs?.source}}};w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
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
}`,...w.parameters?.docs?.source}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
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
}`,...h.parameters?.docs?.source}}};v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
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
}`,...v.parameters?.docs?.source}}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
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
}`,...x.parameters?.docs?.source}}};const Ge=["Playground","CompactProgress","Anatomy","ReadOnly","ValidationError","NewRecipe"];export{w as Anatomy,y as CompactProgress,x as NewRecipe,g as Playground,h as ReadOnly,v as ValidationError,Ge as __namedExportsOrder,ze as default};
